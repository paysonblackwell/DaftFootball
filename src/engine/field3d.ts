import * as THREE from 'three';

export const FIELD_HALF_W = 28; // total 56 (-28..28). Endzones: [-28,-22] and [22,28]
export const ENDZONE_X = 22;
export const FIELD_HALF_H = 15; // total 30 (-15..15)

// 4-Team Plus-Sign (+) Arena geometry (4 arms, 1 team endzone on each tip!)
export const PLUS_ARM_LEN = 26;    // outer tips: W=-26, E=+26, N=-26, S=+26
export const PLUS_ENDZONE = 20;    // goal lines at ±20; endzone depth = 6 units on all 4 ends
export const PLUS_ARM_HALF_W = 9;  // arm width = 18 (-9..+9); center intersection = [-9..9] x [-9..9]

export function clampToPlusField(
  x: number,
  z: number,
  margin = 0.6,
  maxLen = PLUS_ARM_LEN
): { x: number; z: number } {
  const lim = maxLen - margin;
  const halfW = PLUS_ARM_HALF_W - margin;
  let cx = Math.max(-lim, Math.min(lim, x));
  let cz = Math.max(-lim, Math.min(lim, z));
  if (Math.abs(cx) > halfW && Math.abs(cz) > halfW) {
    if (Math.abs(cx) - halfW < Math.abs(cz) - halfW) {
      cx = Math.sign(cx) * halfW;
    } else {
      cz = Math.sign(cz) * halfW;
    }
  }
  return { x: cx, z: cz };
}

export type FieldShape = 'rect' | 'plus';
export type CameraMode = 'broadcast' | 'third_person' | 'action';

export interface WeatherVisual {
  type: 'none' | 'rain' | 'snow' | 'heat' | 'fog' | 'dome_fail' | 'wind';
  remaining: number;
  tint: string;
}

/** Builds a real spinning 3D brown leather football mesh with white stripes & laces! */
export function create3DFootballMesh(): THREE.Group {
  const g = new THREE.Group();
  const leatherGeo = new THREE.SphereGeometry(0.55, 16, 12);
  leatherGeo.scale(1.58, 0.92, 0.92);
  const leatherMat = new THREE.MeshStandardMaterial({
    color: '#7C3F18',
    roughness: 0.45,
    metalness: 0.08,
  });
  const body = new THREE.Mesh(leatherGeo, leatherMat);
  g.add(body);

  // White stripes near tips
  const stripeMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
  const stripeGeo = new THREE.TorusGeometry(0.42, 0.045, 8, 18);
  const s1 = new THREE.Mesh(stripeGeo, stripeMat);
  s1.rotation.y = Math.PI / 2;
  s1.position.x = -0.46;
  g.add(s1);
  const s2 = new THREE.Mesh(stripeGeo, stripeMat);
  s2.rotation.y = Math.PI / 2;
  s2.position.x = 0.46;
  g.add(s2);

  // White stitched laces on top
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 0.06), stripeMat);
  spine.position.set(0, 0.49, 0);
  g.add(spine);
  for (let i = -2; i <= 2; i++) {
    const stitch = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.22), stripeMat);
    stitch.position.set(i * 0.11, 0.49, 0);
    g.add(stitch);
  }

  g.scale.setScalar(1.22);
  return g;
}

export class Stadium3D {
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public renderer: THREE.WebGLRenderer;
  public entityGroup: THREE.Group;
  public fxGroup: THREE.Group;
  public sidelineGroup: THREE.Group;

  private fieldCanvas: HTMLCanvasElement;
  private fieldCtx: CanvasRenderingContext2D;
  private fieldTexture: THREE.CanvasTexture;
  private rectStadiumGroup: THREE.Group;

  // 4-Team Plus-Sign (+) Stadium visuals
  private plusStadiumGroup: THREE.Group;
  private plusCanvas: HTMLCanvasElement;
  private plusCtx: CanvasRenderingContext2D;
  private plusTexture: THREE.CanvasTexture;
  private plusCrowdMesh: THREE.InstancedMesh;
  private plusCrowdBasePositions: { x: number; y: number; z: number; phase: number }[] = [];
  public fieldShape: FieldShape = 'rect';

  private ambientLight: THREE.AmbientLight;
  private dirLight: THREE.DirectionalLight;

  // Weather particle system
  private weatherPoints: THREE.Points;
  private weatherPositions: Float32Array;
  private weatherMaterial: THREE.PointsMaterial;
  private weatherState: WeatherVisual = { type: 'none', remaining: 0, tint: '#FFFFFF' };

  // Rumble shrinking zone ring
  private rumbleRing: THREE.Mesh;

  // Football Mode field markers
  private losLine: THREE.Mesh;
  private firstDownLine: THREE.Mesh;
  private passTargetRing: THREE.Mesh;
  private splatGroup: THREE.Group;

  // Animated bleacher crowd (InstancedMesh!)
  private crowdMesh: THREE.InstancedMesh;
  private crowdBasePositions: { x: number; y: number; z: number; phase: number }[] = [];
  private crowdHypeTimer = 0;
  private dummyObj = new THREE.Object3D();

  // Weird Halftime Disco Stage & Spotlights!
  private discoGroup: THREE.Group;
  private discoLights: THREE.Mesh[] = [];
  private discoActive = false;

  // Camera tracking, modes, intro override & shake
  public cameraMode: CameraMode = 'third_person';
  private focusX = 0;
  private focusZ = 0;
  private attackDir = 1;
  private focusDirX = 1;
  private focusDirZ = 0;
  private camLookCur = new THREE.Vector3(12, 1.2, 0);
  private introCamPos: THREE.Vector3 | null = null;
  private introCamLook: THREE.Vector3 | null = null;
  private shakeIntensity = 0;
  private container: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0B1324');
    this.scene.fog = new THREE.FogExp2('#0B1324', 0.0075);

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.5, 190);
    this.camera.position.set(-18.5, 13.5, 0);
    this.camera.lookAt(13.5, 1.2, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = false;
    container.appendChild(this.renderer.domElement);

    // Lighting
    this.ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0xfff5e4, 1.15);
    this.dirLight.position.set(14, 38, 22);
    this.scene.add(this.dirLight);

    // Stadium apron surround
    const apron = new THREE.Mesh(
      new THREE.PlaneGeometry(156, 156),
      new THREE.MeshLambertMaterial({ color: '#131D33' })
    );
    apron.rotation.x = -Math.PI / 2;
    apron.position.y = -0.06;
    this.scene.add(apron);

    // Rectangular 2-endzone stadium group
    this.rectStadiumGroup = new THREE.Group();
    this.scene.add(this.rectStadiumGroup);

    this.buildStadiumWalls();
    this.crowdMesh = this.buildBleacherCrowd();
    this.populateCrowd('#002244', '#69BE28', '#AA0000', '#B3995D', 0.85);
    this.rectStadiumGroup.add(this.crowdMesh);

    // Football field canvas texture
    this.fieldCanvas = document.createElement('canvas');
    this.fieldCanvas.width = 2048;
    this.fieldCanvas.height = 1024;
    this.fieldCtx = this.fieldCanvas.getContext('2d')!;
    this.fieldTexture = new THREE.CanvasTexture(this.fieldCanvas);
    this.fieldTexture.colorSpace = THREE.SRGBColorSpace;
    this.fieldTexture.anisotropy = 8;

    this.paintField('AFC', 'NFC', '#00338D', '#A71930', false, 'D.A.F.T. STADIUM');

    const fieldMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(FIELD_HALF_W * 2, FIELD_HALF_H * 2),
      new THREE.MeshLambertMaterial({ map: this.fieldTexture })
    );
    fieldMesh.rotation.x = -Math.PI / 2;
    fieldMesh.position.y = 0;
    this.rectStadiumGroup.add(fieldMesh);

    // 3D Goalposts on left and right end zones
    this.buildGoalpost(-FIELD_HALF_W + 0.6, 0, 0, this.rectStadiumGroup);
    this.buildGoalpost(FIELD_HALF_W - 0.6, 0, 0, this.rectStadiumGroup);

    // Plus-Sign (+) 4-Goal Division Stadium group (hidden until needed)
    this.plusStadiumGroup = new THREE.Group();
    this.plusStadiumGroup.visible = false;
    this.scene.add(this.plusStadiumGroup);

    this.plusCanvas = document.createElement('canvas');
    this.plusCanvas.width = 2048;
    this.plusCanvas.height = 2048;
    this.plusCtx = this.plusCanvas.getContext('2d')!;
    this.plusTexture = new THREE.CanvasTexture(this.plusCanvas);
    this.plusTexture.colorSpace = THREE.SRGBColorSpace;
    this.plusTexture.anisotropy = 8;

    const plusFieldMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(PLUS_ARM_LEN * 2, PLUS_ARM_LEN * 2),
      new THREE.MeshLambertMaterial({ map: this.plusTexture, transparent: true, alphaTest: 0.1 })
    );
    plusFieldMesh.rotation.x = -Math.PI / 2;
    plusFieldMesh.position.y = 0.005;
    this.plusStadiumGroup.add(plusFieldMesh);

    this.buildPlusStadiumWallsAndGoalposts();
    this.plusCrowdMesh = this.buildPlusBleacherCrowd();
    this.plusStadiumGroup.add(this.plusCrowdMesh);

    // Rumble shrinking storm ring
    this.rumbleRing = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.0, 64),
      new THREE.MeshBasicMaterial({ color: '#EF4444', side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
    );
    this.rumbleRing.rotation.x = -Math.PI / 2;
    this.rumbleRing.position.y = 0.08;
    this.rumbleRing.visible = false;
    this.scene.add(this.rumbleRing);

    // Dynamic groups
    this.splatGroup = new THREE.Group();
    this.fxGroup = new THREE.Group();
    this.sidelineGroup = new THREE.Group();
    this.entityGroup = new THREE.Group();
    this.scene.add(this.splatGroup);
    this.scene.add(this.fxGroup);
    this.scene.add(this.sidelineGroup);
    this.scene.add(this.entityGroup);

    // Halftime Disco Stage & Spotlights!
    this.discoGroup = this.buildHalftimeDisco();
    this.discoGroup.visible = false;
    this.scene.add(this.discoGroup);

    // Football Mode turf lines
    const lineGeo = new THREE.PlaneGeometry(0.42, FIELD_HALF_H * 2);
    this.losLine = new THREE.Mesh(
      lineGeo,
      new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.85, depthWrite: false })
    );
    this.losLine.rotation.x = -Math.PI / 2;
    this.losLine.position.y = 0.045;
    this.losLine.visible = false;
    this.scene.add(this.losLine);

    this.firstDownLine = new THREE.Mesh(
      lineGeo,
      new THREE.MeshBasicMaterial({ color: '#FACC15', transparent: true, opacity: 0.92, depthWrite: false })
    );
    this.firstDownLine.rotation.x = -Math.PI / 2;
    this.firstDownLine.position.y = 0.048;
    this.firstDownLine.visible = false;
    this.scene.add(this.firstDownLine);

    this.passTargetRing = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.35, 28),
      new THREE.MeshBasicMaterial({ color: '#22C55E', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })
    );
    this.passTargetRing.rotation.x = -Math.PI / 2;
    this.passTargetRing.position.y = 0.065;
    this.passTargetRing.visible = false;
    this.scene.add(this.passTargetRing);

    // Weather particles
    const count = 420;
    this.weatherPositions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      this.weatherPositions[i * 3] = (Math.random() - 0.5) * 64;
      this.weatherPositions[i * 3 + 1] = Math.random() * 24;
      this.weatherPositions[i * 3 + 2] = (Math.random() - 0.5) * 38;
    }
    const weatherGeo = new THREE.BufferGeometry();
    weatherGeo.setAttribute('position', new THREE.BufferAttribute(this.weatherPositions, 3));
    this.weatherMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, transparent: true, opacity: 0.75 });
    this.weatherPoints = new THREE.Points(weatherGeo, this.weatherMaterial);
    this.weatherPoints.visible = false;
    this.scene.add(this.weatherPoints);

    window.addEventListener('resize', this.handleResize);
  }

  private buildStadiumWalls() {
    const wallMat = new THREE.MeshLambertMaterial({ color: '#1E293B' });
    const trimMat = new THREE.MeshLambertMaterial({ color: '#F59E0B' });

    // North & South sideline walls (spaced out enough for sideline benches, mascots & cheerleaders!)
    const topWall = new THREE.Mesh(new THREE.BoxGeometry(FIELD_HALF_W * 2 + 8, 2.2, 1.2), wallMat);
    topWall.position.set(0, 1.1, -FIELD_HALF_H - 3.8);
    this.rectStadiumGroup.add(topWall);

    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(FIELD_HALF_W * 2 + 8, 0.25, 1.3), trimMat);
    topTrim.position.set(0, 2.25, -FIELD_HALF_H - 3.8);
    this.rectStadiumGroup.add(topTrim);

    // North & South Bleacher Tiers
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshLambertMaterial({ color: i % 2 === 0 ? '#1A2438' : '#24324C' });
      const northStand = new THREE.Mesh(new THREE.BoxGeometry(FIELD_HALF_W * 2 + 10, 1.6, 2.8), mat);
      northStand.position.set(0, 2.4 + i * 1.4, -FIELD_HALF_H - 5.8 - i * 2.5);
      this.rectStadiumGroup.add(northStand);

      // Endzone bleachers behind both goalposts so 3rd-person view looks epic!
      const leftStand = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.6, FIELD_HALF_H * 2 + 8), mat);
      leftStand.position.set(-FIELD_HALF_W - 4.4 - i * 2.5, 2.2 + i * 1.4, 0);
      this.rectStadiumGroup.add(leftStand);

      const rightStand = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.6, FIELD_HALF_H * 2 + 8), mat);
      rightStand.position.set(FIELD_HALF_W + 4.4 + i * 2.5, 2.2 + i * 1.4, 0);
      this.rectStadiumGroup.add(rightStand);
    }

    // Floodlight towers
    const towerPositions: [number, number][] = [
      [-FIELD_HALF_W - 3.5, -FIELD_HALF_H - 4.5],
      [FIELD_HALF_W + 3.5, -FIELD_HALF_H - 4.5],
      [-FIELD_HALF_W - 3.5, FIELD_HALF_H + 4.5],
      [FIELD_HALF_W + 3.5, FIELD_HALF_H + 4.5],
    ];
    const poleMat = new THREE.MeshLambertMaterial({ color: '#475569' });
    const lightMat = new THREE.MeshBasicMaterial({ color: '#FEF9C3' });
    for (const [tx, tz] of towerPositions) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 13, 8), poleMat);
      pole.position.set(tx, 6.5, tz);
      this.rectStadiumGroup.add(pole);
      const bank = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 0.6), lightMat);
      bank.position.set(tx, 13.2, tz);
      bank.lookAt(0, 0, 0);
      this.rectStadiumGroup.add(bank);
    }
  }

  private buildPlusStadiumWallsAndGoalposts() {
    const wallMat = new THREE.MeshLambertMaterial({ color: '#1E293B' });
    const trimMat = new THREE.MeshLambertMaterial({ color: '#F59E0B' });

    const addWall = (x: number, z: number, w: number, d: number) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 1.35, d), wallMat);
      wall.position.set(x, 0.675, z);
      this.plusStadiumGroup.add(wall);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.22, d + 0.08), trimMat);
      trim.position.set(x, 1.42, z);
      this.plusStadiumGroup.add(trim);
    };

    const A = PLUS_ARM_LEN + 0.65;     // 26.65
    const W = PLUS_ARM_HALF_W + 0.65;  // 9.65
    const armSeg = A - W;              // 17.0
    const armMid = W + armSeg / 2;     // 18.15
    const tipSpan = W * 2 + 0.7;       // 20.0

    // 4 Endcap walls at the 4 tips of the +
    addWall(-A, 0, 0.8, tipSpan);
    addWall(A, 0, 0.8, tipSpan);
    addWall(0, -A, tipSpan, 0.8);
    addWall(0, A, tipSpan, 0.8);

    // 8 Arm sideline walls tracing the crisp '+' silhouette
    addWall(-armMid, -W, armSeg, 0.8);
    addWall(-armMid, W, armSeg, 0.8);
    addWall(armMid, -W, armSeg, 0.8);
    addWall(armMid, W, armSeg, 0.8);
    addWall(-W, -armMid, 0.8, armSeg);
    addWall(W, -armMid, 0.8, armSeg);
    addWall(-W, armMid, 0.8, armSeg);
    addWall(W, armMid, 0.8, armSeg);

    // 4 3D Yellow Goalposts — one on each tip of the +!
    this.buildGoalpost(-PLUS_ARM_LEN + 0.65, 0, 0, this.plusStadiumGroup);
    this.buildGoalpost(PLUS_ARM_LEN - 0.65, 0, 0, this.plusStadiumGroup);
    this.buildGoalpost(0, -PLUS_ARM_LEN + 0.65, Math.PI / 2, this.plusStadiumGroup);
    this.buildGoalpost(0, PLUS_ARM_LEN - 0.65, Math.PI / 2, this.plusStadiumGroup);

    // 4 Corner Stadium Bleacher Blocks + Floodlights tucked into the 4 outer corner cutouts of the +!
    const corners: [number, number][] = [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ];
    const poleMat = new THREE.MeshLambertMaterial({ color: '#475569' });
    const lightMat = new THREE.MeshBasicMaterial({ color: '#FEF9C3' });
    for (const [sx, sz] of corners) {
      for (let tier = 0; tier < 3; tier++) {
        const mat = new THREE.MeshLambertMaterial({ color: tier % 2 === 0 ? '#1A2438' : '#24324C' });
        const d = 13.8 + tier * 2.6;
        const size = 9.5 - tier * 0.4;
        const block = new THREE.Mesh(new THREE.BoxGeometry(size, 1.5, size), mat);
        block.position.set(sx * (d + 2.4), 1.4 + tier * 1.35, sz * (d + 2.4));
        this.plusStadiumGroup.add(block);
      }
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 14, 8), poleMat);
      pole.position.set(sx * 24, 7, sz * 24);
      this.plusStadiumGroup.add(pole);
      const bank = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 0.6), lightMat);
      bank.position.set(sx * 24, 14.2, sz * 24);
      bank.lookAt(0, 0, 0);
      this.plusStadiumGroup.add(bank);
    }
  }

  private buildPlusBleacherCrowd(): THREE.InstancedMesh {
    this.plusCrowdBasePositions = [];
    const corners: [number, number][] = [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ];
    for (const [sx, sz] of corners) {
      for (let tier = 0; tier < 3; tier++) {
        const base = 13.8 + tier * 2.6 + 2.4;
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (Math.abs(r) < 1 && Math.abs(c) < 1) continue;
            this.plusCrowdBasePositions.push({
              x: sx * base + r * 1.55 + (Math.random() - 0.5) * 0.3,
              y: 2.65 + tier * 1.35,
              z: sz * base + c * 1.55 + (Math.random() - 0.5) * 0.3,
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
      }
    }
    const fanGeo = new THREE.BoxGeometry(0.7, 1.05, 0.7);
    const fanMat = new THREE.MeshLambertMaterial({ color: '#FFFFFF' });
    return new THREE.InstancedMesh(fanGeo, fanMat, this.plusCrowdBasePositions.length);
  }

  public setFieldShape(shape: FieldShape) {
    this.fieldShape = shape;
    this.rectStadiumGroup.visible = shape === 'rect';
    this.plusStadiumGroup.visible = shape === 'plus';
    if (shape === 'plus') {
      this.setFootballLines(false);
      this.setRumbleRing(false, 1);
      this.setHalftimeDisco(false);
    }
  }

  /** Paint the 4-Goal Plus-Sign (+) turf with 4 distinct Team End Zones & Center Scramble Circle! */
  public paintPlusField(
    teams4: { id: string; name: string; primaryColor: string; secondaryColor: string }[],
    title: string
  ) {
    const ctx = this.plusCtx;
    const S = this.plusCanvas.width; // 2048 x 2048 maps [-26..26] x [-26..26]
    const worldToPx = (v: number) => ((v + PLUS_ARM_LEN) / (PLUS_ARM_LEN * 2)) * S;
    const armMin = worldToPx(-PLUS_ARM_HALF_W);
    const armMax = worldToPx(PLUS_ARM_HALF_W);
    const armSpan = armMax - armMin;
    const ezMin = worldToPx(-PLUS_ENDZONE);
    const ezMax = worldToPx(PLUS_ENDZONE);

    ctx.clearRect(0, 0, S, S);

    // Clip to exact '+' polygon
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, armMin, S, armSpan);
    ctx.rect(armMin, 0, armSpan, S);
    ctx.clip();

    // Base mowed turf
    ctx.fillStyle = '#256E35';
    ctx.fillRect(0, 0, S, S);

    // Alternating stripes on West & East arms
    const stripeW = (ezMax - ezMin) / 14;
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#236932' : '#2D7D3E';
      ctx.fillRect(ezMin + i * stripeW, armMin, stripeW + 1, armSpan);
    }
    // Alternating stripes on North & South arms (outside center square)
    for (let i = 0; i < 14; i++) {
      const y = ezMin + i * stripeW;
      if (y + stripeW > armMin && y < armMax) continue;
      ctx.fillStyle = i % 2 === 0 ? '#236932' : '#2D7D3E';
      ctx.fillRect(armMin, y, armSpan, stripeW + 1);
    }

    // Center intersection crisp darker turf square
    ctx.fillStyle = '#21612E';
    ctx.fillRect(armMin, armMin, armSpan, armSpan);

    // 4 Team End Zones: [0]=West, [1]=East, [2]=North, [3]=South
    const t0 = teams4[0];
    const t1 = teams4[1];
    const t2 = teams4[2];
    const t3 = teams4[3];

    // West End Zone (Team 0)
    ctx.fillStyle = t0?.primaryColor ?? '#002244';
    ctx.fillRect(0, armMin, ezMin, armSpan);
    // East End Zone (Team 1)
    ctx.fillStyle = t1?.primaryColor ?? '#AA0000';
    ctx.fillRect(ezMax, armMin, S - ezMax, armSpan);
    // North End Zone (Team 2)
    ctx.fillStyle = t2?.primaryColor ?? '#003594';
    ctx.fillRect(armMin, 0, armSpan, ezMin);
    // South End Zone (Team 3)
    ctx.fillStyle = t3?.primaryColor ?? '#97233F';
    ctx.fillRect(armMin, ezMax, armSpan, S - ezMax);

    // Colored goal-approach arrows painted on turf leading into each team's goal
    const drawGoalChevrons = (cx: number, cy: number, rot: number, color: string) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.28;
      for (const offset of [-70, 0, 70]) {
        ctx.beginPath();
        ctx.moveTo(offset + 28, 0);
        ctx.lineTo(offset - 16, -48);
        ctx.lineTo(offset - 4, -48);
        ctx.lineTo(offset + 40, 0);
        ctx.lineTo(offset - 4, 48);
        ctx.lineTo(offset - 16, 48);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };
    drawGoalChevrons(worldToPx(-14.5), S / 2, Math.PI, t0?.secondaryColor ?? '#FFFFFF');
    drawGoalChevrons(worldToPx(14.5), S / 2, 0, t1?.secondaryColor ?? '#FFFFFF');
    drawGoalChevrons(S / 2, worldToPx(-14.5), -Math.PI / 2, t2?.secondaryColor ?? '#FFFFFF');
    drawGoalChevrons(S / 2, worldToPx(14.5), Math.PI / 2, t3?.secondaryColor ?? '#FFFFFF');

    // End Zone Team Names
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.font = '900 84px Impact, Arial Black, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // West
    ctx.save();
    ctx.translate(ezMin * 0.5, S / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText((t0?.name ?? 'WEST').toUpperCase().slice(0, 12), 0, 0);
    ctx.restore();

    // East
    ctx.save();
    ctx.translate(ezMax + (S - ezMax) * 0.5, S / 2);
    ctx.rotate(Math.PI / 2);
    ctx.fillText((t1?.name ?? 'EAST').toUpperCase().slice(0, 12), 0, 0);
    ctx.restore();

    // North
    ctx.save();
    ctx.translate(S / 2, ezMin * 0.5);
    ctx.fillText((t2?.name ?? 'NORTH').toUpperCase().slice(0, 12), 0, 0);
    ctx.restore();

    // South
    ctx.save();
    ctx.translate(S / 2, ezMax + (S - ezMax) * 0.5);
    ctx.fillText((t3?.name ?? 'SOUTH').toUpperCase().slice(0, 12), 0, 0);
    ctx.restore();

    // Goal Lines & Yard Lines on all 4 arms
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;
    // Goal lines at ±20
    ctx.beginPath();
    ctx.moveTo(ezMin, armMin); ctx.lineTo(ezMin, armMax);
    ctx.moveTo(ezMax, armMin); ctx.lineTo(ezMax, armMax);
    ctx.moveTo(armMin, ezMin); ctx.lineTo(armMax, ezMin);
    ctx.moveTo(armMin, ezMax); ctx.lineTo(armMax, ezMax);
    ctx.stroke();

    // Yard lines at ±15 and ±10 on all 4 arms
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(255,255,255,0.72)';
    for (const yld of [10, 15]) {
      const pNeg = worldToPx(-yld);
      const pPos = worldToPx(yld);
      ctx.beginPath();
      ctx.moveTo(pNeg, armMin); ctx.lineTo(pNeg, armMax);
      ctx.moveTo(pPos, armMin); ctx.lineTo(pPos, armMax);
      ctx.moveTo(armMin, pNeg); ctx.lineTo(armMax, pNeg);
      ctx.moveTo(armMin, pPos); ctx.lineTo(armMax, pPos);
      ctx.stroke();
    }

    // Center Scramble Ring & Midfield Division Shield
    ctx.save();
    ctx.translate(S / 2, S / 2);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.78)';
    ctx.lineWidth = 10;
    ctx.setLineDash([24, 14]);
    ctx.beginPath();
    ctx.arc(0, 0, 210, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 0, 120, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FACC15';
    ctx.font = '900 40px Impact, sans-serif';
    ctx.fillText(title.toUpperCase().slice(0, 14), 0, -14);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 28px Impact, sans-serif';
    ctx.fillText('4-GOAL SCRAMBLE', 0, 28);
    ctx.restore();

    ctx.restore();

    // Crisp white 12-edge perimeter outline around the '+'
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(armMin, 7);
    ctx.lineTo(armMax, 7);
    ctx.lineTo(armMax, armMin);
    ctx.lineTo(S - 7, armMin);
    ctx.lineTo(S - 7, armMax);
    ctx.lineTo(armMax, armMax);
    ctx.lineTo(armMax, S - 7);
    ctx.lineTo(armMin, S - 7);
    ctx.lineTo(armMin, armMax);
    ctx.lineTo(7, armMax);
    ctx.lineTo(7, armMin);
    ctx.lineTo(armMin, armMin);
    ctx.closePath();
    ctx.stroke();

    this.plusTexture.needsUpdate = true;

    // Color the 4-corner bleacher crowds with the 4 division teams!
    const colors = teams4.map((t) => new THREE.Color(t.primaryColor));
    const secColors = teams4.map((t) => new THREE.Color(t.secondaryColor));
    for (let i = 0; i < this.plusCrowdBasePositions.length; i++) {
      const bp = this.plusCrowdBasePositions[i];
      const idx = Math.floor(Math.random() * Math.max(1, colors.length));
      const col = Math.random() < 0.72 ? colors[idx] : secColors[idx];
      this.plusCrowdMesh.setColorAt(i, col);
      this.dummyObj.position.set(bp.x, bp.y, bp.z);
      this.dummyObj.updateMatrix();
      this.plusCrowdMesh.setMatrixAt(i, this.dummyObj.matrix);
    }
    if (this.plusCrowdMesh.instanceColor) this.plusCrowdMesh.instanceColor.needsUpdate = true;
    this.plusCrowdMesh.instanceMatrix.needsUpdate = true;
  }

  private buildBleacherCrowd(): THREE.InstancedMesh {
    this.crowdBasePositions = [];
    // North bleachers (~200 fans)
    for (let row = 0; row < 4; row++) {
      for (let c = 0; c < 46; c++) {
        this.crowdBasePositions.push({
          x: -FIELD_HALF_W - 2 + (c / 45) * (FIELD_HALF_W * 2 + 4) + (Math.random() - 0.5) * 0.4,
          y: 3.7 + row * 1.4,
          z: -FIELD_HALF_H - 5.6 - row * 2.5 + (Math.random() - 0.5) * 0.4,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
    // Left & Right Endzone bleachers (~140 fans, super visible in 3rd-Person Cam!)
    for (let row = 0; row < 3; row++) {
      for (let c = 0; c < 22; c++) {
        const zPos = -FIELD_HALF_H - 1 + (c / 21) * (FIELD_HALF_H * 2 + 2);
        this.crowdBasePositions.push({
          x: -FIELD_HALF_W - 4.3 - row * 2.5,
          y: 3.5 + row * 1.4,
          z: zPos,
          phase: Math.random() * Math.PI * 2,
        });
        this.crowdBasePositions.push({
          x: FIELD_HALF_W + 4.3 + row * 2.5,
          y: 3.5 + row * 1.4,
          z: zPos,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    const fanGeo = new THREE.BoxGeometry(0.68, 1.05, 0.68);
    const fanMat = new THREE.MeshLambertMaterial({ color: '#FFFFFF' });
    const mesh = new THREE.InstancedMesh(fanGeo, fanMat, this.crowdBasePositions.length);
    return mesh;
  }

  /** Color bleacher crowd using real home-vs-away fan takeover ratio! */
  public populateCrowd(
    homePrimary: string,
    homeSecondary: string,
    awayPrimary: string,
    awaySecondary: string,
    homeFanRatio: number
  ) {
    const cHome1 = new THREE.Color(homePrimary);
    const cHome2 = new THREE.Color(homeSecondary);
    const cAway1 = new THREE.Color(awayPrimary);
    const cAway2 = new THREE.Color(awaySecondary);
    const cNeutral = new THREE.Color('#E2E8F0');

    for (let i = 0; i < this.crowdBasePositions.length; i++) {
      const r = Math.random();
      let col: THREE.Color;
      if (r < homeFanRatio) {
        col = Math.random() < 0.72 ? cHome1 : cHome2;
      } else if (r < 0.96) {
        col = Math.random() < 0.72 ? cAway1 : cAway2;
      } else {
        col = cNeutral;
      }
      this.crowdMesh.setColorAt(i, col);
      const bp = this.crowdBasePositions[i];
      this.dummyObj.position.set(bp.x, bp.y, bp.z);
      this.dummyObj.updateMatrix();
      this.crowdMesh.setMatrixAt(i, this.dummyObj.matrix);
    }
    if (this.crowdMesh.instanceColor) this.crowdMesh.instanceColor.needsUpdate = true;
    this.crowdMesh.instanceMatrix.needsUpdate = true;
  }

  public triggerCrowdHype(duration = 2.6) {
    this.crowdHypeTimer = Math.max(this.crowdHypeTimer, duration);
  }

  private buildHalftimeDisco(): THREE.Group {
    const g = new THREE.Group();
    // Glowing neon midfield dance stage
    const stage = new THREE.Mesh(
      new THREE.CylinderGeometry(7.2, 7.6, 0.35, 32),
      new THREE.MeshBasicMaterial({ color: '#EC4899', transparent: true, opacity: 0.55 })
    );
    stage.position.set(0, 0.18, 0);
    g.add(stage);

    // 4 colored spotlight cones sweeping down onto midfield!
    const colors = ['#EC4899', '#22D3EE', '#FACC15', '#A855F7'];
    this.discoLights = [];
    colors.forEach((hex, idx) => {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(4.2, 18, 16, 1, true),
        new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
      );
      const ang = (idx / 4) * Math.PI * 2;
      cone.position.set(Math.cos(ang) * 4.5, 9, Math.sin(ang) * 4.5);
      g.add(cone);
      this.discoLights.push(cone);
    });
    return g;
  }

  public setHalftimeDisco(active: boolean) {
    this.discoActive = active;
    this.discoGroup.visible = active;
  }

  public setIntroCamera(pos: THREE.Vector3, lookAt: THREE.Vector3) {
    this.introCamPos = pos;
    this.introCamLook = lookAt;
  }

  public clearIntroCamera() {
    this.introCamPos = null;
    this.introCamLook = null;
  }

  private buildGoalpost(xPos: number, zPos = 0, rotY = 0, parent: THREE.Object3D = this.scene) {
    const g = new THREE.Group();
    const postMat = new THREE.MeshLambertMaterial({ color: '#FACC15' });
    const padMat = new THREE.MeshLambertMaterial({ color: '#1E293B' });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 2.5, 8), padMat);
    base.position.set(0, 1.25, 0);
    g.add(base);

    const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 5.2, 8), postMat);
    crossbar.rotation.x = Math.PI / 2;
    crossbar.position.set(0, 2.6, 0);
    g.add(crossbar);

    const leftUp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 5.2, 8), postMat);
    leftUp.position.set(0, 5.2, -2.6);
    g.add(leftUp);

    const rightUp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 5.2, 8), postMat);
    rightUp.position.set(0, 5.2, 2.6);
    g.add(rightUp);

    g.position.set(xPos, 0, zPos);
    g.rotation.y = rotY;
    parent.add(g);
  }

  public paintField(
    leftLabel: string,
    rightLabel: string,
    leftColor: string,
    rightColor: string,
    isRumble = false,
    stadiumName = 'D.A.F.T. STADIUM',
    midfieldAccent = '#FACC15'
  ) {
    const ctx = this.fieldCtx;
    const W = this.fieldCanvas.width;
    const H = this.fieldCanvas.height;

    const ezPx = Math.round(W * ((FIELD_HALF_W - ENDZONE_X) / (FIELD_HALF_W * 2)));
    const playW = W - ezPx * 2;
    const stripes = 20;
    const stripeW = playW / stripes;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#246B34' : '#2C7B3D';
      ctx.fillRect(ezPx + i * stripeW, 0, stripeW + 1, H);
    }

    // End Zones
    ctx.fillStyle = isRumble ? '#1E293B' : leftColor;
    ctx.fillRect(0, 0, ezPx, H);
    ctx.fillStyle = isRumble ? '#1E293B' : rightColor;
    ctx.fillRect(W - ezPx, 0, ezPx, H);

    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = '900 86px Impact, Arial Black, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.save();
    ctx.translate(ezPx * 0.5, H / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(isRumble ? 'CHAOS ARENA' : leftLabel.toUpperCase().slice(0, 14), 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(W - ezPx * 0.5, H / 2);
    ctx.rotate(Math.PI / 2);
    ctx.fillText(isRumble ? 'D.A.F.T. CHAOS' : rightLabel.toUpperCase().slice(0, 14), 0, 0);
    ctx.restore();
    ctx.restore();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, W - 14, H - 14);

    ctx.lineWidth = 8;
    for (let i = 0; i <= 10; i++) {
      const x = ezPx + (playW * i) / 10;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }

    ctx.lineWidth = 4;
    for (let i = 1; i < 100; i++) {
      if (i % 10 === 0) continue;
      const x = ezPx + (playW * i) / 100;
      ctx.beginPath();
      ctx.moveTo(x, H * 0.36);
      ctx.lineTo(x, H * 0.385);
      ctx.moveTo(x, H * 0.615);
      ctx.lineTo(x, H * 0.64);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = 'bold 54px Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ['10', '20', '30', '40', '50', '40', '30', '20', '10'].forEach((lbl, idx) => {
      const x = ezPx + (playW * (idx + 1)) / 10;
      ctx.fillText(lbl, x, H * 0.14);
      ctx.fillText(lbl, x, H * 0.86);
    });

    // Midfield Shield + REAL STADIUM NAME painted on the turf!
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.strokeStyle = midfieldAccent;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.arc(0, 0, 126, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = midfieldAccent;
    ctx.font = '900 42px Impact, sans-serif';
    ctx.fillText(stadiumName.toUpperCase().slice(0, 18), 0, -14);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 32px Impact, sans-serif';
    ctx.fillText(isRumble ? 'CHAOS' : 'D.A.F.T.', 0, 34);
    ctx.restore();

    // Sideline painted stadium banners
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '900 34px Impact, sans-serif';
    ctx.fillText(`★ ${stadiumName.toUpperCase()} ★`, W / 2, 46);
    ctx.fillText(`★ ${stadiumName.toUpperCase()} ★`, W / 2, H - 46);

    this.fieldTexture.needsUpdate = true;
  }

  public triggerWeather(type: WeatherVisual['type'], duration: number, tint: string) {
    this.weatherState = { type, remaining: duration, tint };
    this.weatherPoints.visible = type === 'rain' || type === 'snow';
    if (type === 'rain') {
      this.weatherMaterial.color.set('#93C5FD');
      this.weatherMaterial.size = 0.28;
      this.weatherMaterial.opacity = 0.8;
    } else if (type === 'snow') {
      this.weatherMaterial.color.set('#FFFFFF');
      this.weatherMaterial.size = 0.48;
      this.weatherMaterial.opacity = 0.9;
    }
  }

  public setRumbleRing(visible: boolean, radius: number) {
    this.rumbleRing.visible = visible;
    if (visible) this.rumbleRing.scale.set(radius, radius, 1);
  }

  public setFootballLines(visible: boolean, losX = 0, firstDownX = 0) {
    this.losLine.visible = visible;
    this.firstDownLine.visible = visible;
    if (visible) {
      this.losLine.position.x = losX;
      this.firstDownLine.position.x = Math.max(-ENDZONE_X, Math.min(ENDZONE_X, firstDownX));
    }
  }

  public setPassTarget(visible: boolean, x = 0, z = 0) {
    this.passTargetRing.visible = visible;
    if (visible) {
      this.passTargetRing.position.set(x, 0.065, z);
      const pulse = 1 + Math.sin(performance.now() * 0.014) * 0.16;
      this.passTargetRing.scale.set(pulse, pulse, 1);
    }
  }

  public addBloodSplatter(x: number, z: number, radius = 1.6) {
    while (this.splatGroup.children.length >= 45) {
      this.splatGroup.remove(this.splatGroup.children[0]);
    }
    const g = new THREE.Group();
    const colors = ['#991B1B', '#B91C1C', '#7F1D1D', '#DC2626'];
    const blobs = 3 + Math.floor(Math.random() * 4);
    for (let i = 0; i < blobs; i++) {
      const r = radius * (i === 0 ? 0.65 : 0.2 + Math.random() * 0.32);
      const mesh = new THREE.Mesh(
        new THREE.CircleGeometry(r, 12),
        new THREE.MeshBasicMaterial({
          color: colors[Math.floor(Math.random() * colors.length)],
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
        })
      );
      mesh.rotation.x = -Math.PI / 2;
      const ang = Math.random() * Math.PI * 2;
      const dist = i === 0 ? 0 : radius * (0.35 + Math.random() * 0.65);
      mesh.position.set(Math.cos(ang) * dist, 0.025 + i * 0.001, Math.sin(ang) * dist);
      g.add(mesh);
    }
    g.position.set(x, 0, z);
    this.splatGroup.add(g);
  }

  public clearBloodSplatters() {
    while (this.splatGroup.children.length > 0) {
      this.splatGroup.remove(this.splatGroup.children[0]);
    }
  }

  public clearSidelines() {
    while (this.sidelineGroup.children.length > 0) {
      this.sidelineGroup.remove(this.sidelineGroup.children[0]);
    }
  }

  public addShake(amount: number) {
    this.shakeIntensity = Math.min(1.6, this.shakeIntensity + amount);
  }

  public focusCamera(x: number, z: number, attackDir = 1, dirX?: number, dirZ?: number) {
    this.focusX = x;
    this.focusZ = z;
    this.attackDir = attackDir >= 0 ? 1 : -1;
    if (dirX !== undefined && dirZ !== undefined) {
      const len = Math.hypot(dirX, dirZ);
      if (len > 0.01) {
        this.focusDirX = dirX / len;
        this.focusDirZ = dirZ / len;
      }
    } else {
      this.focusDirX = this.attackDir;
      this.focusDirZ = 0;
    }
  }

  public update(dt: number) {
    const nowSec = performance.now() * 0.001;

    // Animate bleacher crowd bobbing (wild jumping during hype/TDs/halftime!)
    if (this.crowdHypeTimer > 0) this.crowdHypeTimer -= dt;
    const bounceAmp = this.discoActive || this.crowdHypeTimer > 0 ? 0.58 : 0.14;
    const bounceFreq = this.discoActive || this.crowdHypeTimer > 0 ? 12 : 4.2;
    if (this.fieldShape === 'plus') {
      for (let i = 0; i < this.plusCrowdBasePositions.length; i++) {
        const bp = this.plusCrowdBasePositions[i];
        const bob = Math.abs(Math.sin(nowSec * bounceFreq + bp.phase)) * bounceAmp;
        this.dummyObj.position.set(bp.x, bp.y + bob, bp.z);
        this.dummyObj.updateMatrix();
        this.plusCrowdMesh.setMatrixAt(i, this.dummyObj.matrix);
      }
      this.plusCrowdMesh.instanceMatrix.needsUpdate = true;
    } else {
      for (let i = 0; i < this.crowdBasePositions.length; i++) {
        const bp = this.crowdBasePositions[i];
        const bob = Math.abs(Math.sin(nowSec * bounceFreq + bp.phase)) * bounceAmp;
        this.dummyObj.position.set(bp.x, bp.y + bob, bp.z);
        this.dummyObj.updateMatrix();
        this.crowdMesh.setMatrixAt(i, this.dummyObj.matrix);
      }
      this.crowdMesh.instanceMatrix.needsUpdate = true;
    }

    // Animate Weird Halftime Disco lights!
    if (this.discoActive) {
      this.discoGroup.rotation.y += dt * 1.9;
      this.discoLights.forEach((cone, idx) => {
        cone.rotation.z = Math.sin(nowSec * 3.5 + idx) * 0.45;
      });
    }

    // Camera smooth tracking + Intro pan override + 3 modes + shake
    this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 3.8);
    const sx = (Math.random() - 0.5) * this.shakeIntensity * 1.3;
    const sy = (Math.random() - 0.5) * this.shakeIntensity * 0.8;

    let desiredPos: THREE.Vector3;
    let desiredLook: THREE.Vector3;

    if (this.introCamPos && this.introCamLook) {
      desiredPos = this.introCamPos;
      desiredLook = this.introCamLook;
    } else if (this.discoActive) {
      // Dramatic circling halftime show camera!
      desiredPos = new THREE.Vector3(Math.cos(nowSec * 0.8) * 19, 11.5, Math.sin(nowSec * 0.8) * 19);
      desiredLook = new THREE.Vector3(0, 2.0, 0);
    } else if (this.fieldShape === 'plus') {
      if (this.cameraMode === 'third_person') {
        const camX = Math.max(-PLUS_ARM_LEN - 14, Math.min(PLUS_ARM_LEN + 14, this.focusX - this.focusDirX * 16.5));
        const camZ = Math.max(-PLUS_ARM_LEN - 14, Math.min(PLUS_ARM_LEN + 14, this.focusZ - this.focusDirZ * 16.5));
        desiredPos = new THREE.Vector3(camX, 15.5, camZ);
        desiredLook = new THREE.Vector3(this.focusX + this.focusDirX * 11 + sx, 1.2 + sy, this.focusZ + this.focusDirZ * 11);
      } else if (this.cameraMode === 'action') {
        const cx = Math.max(-16, Math.min(16, this.focusX * 0.6));
        const cz = Math.max(-16, Math.min(16, this.focusZ * 0.6));
        desiredPos = new THREE.Vector3(cx, 28, cz + 22);
        desiredLook = new THREE.Vector3(cx + sx, 0.8 + sy, cz * 0.85);
      } else {
        // High angled overhead Broadcast view showing the entire '+' map and all 4 team end zones + goalposts!
        const cx = Math.max(-5, Math.min(5, this.focusX * 0.16));
        const cz = Math.max(-5, Math.min(5, this.focusZ * 0.16));
        desiredPos = new THREE.Vector3(cx, 70, cz + 25);
        desiredLook = new THREE.Vector3(cx * 0.35 + sx, sy, cz * 0.35 - 1.2);
      }
    } else if (this.cameraMode === 'third_person') {
      const dir = this.attackDir;
      const camX = Math.max(-FIELD_HALF_W - 16, Math.min(FIELD_HALF_W + 16, this.focusX - dir * 18.5));
      const camZ = Math.max(-FIELD_HALF_H * 0.65, Math.min(FIELD_HALF_H * 0.65, this.focusZ * 0.6));
      desiredPos = new THREE.Vector3(camX, 13.5, camZ);
      desiredLook = new THREE.Vector3(this.focusX + dir * 13.5 + sx, 1.2 + sy, this.focusZ * 0.42);
    } else if (this.cameraMode === 'action') {
      const cx = Math.max(-16, Math.min(16, this.focusX * 0.72));
      const cz = Math.max(-7, Math.min(7, this.focusZ * 0.45));
      desiredPos = new THREE.Vector3(cx, 21.5, 22 + cz);
      desiredLook = new THREE.Vector3(cx + sx, 0.8 + sy, cz * 0.65);
    } else {
      const cx = Math.max(-9, Math.min(9, this.focusX * 0.32));
      const cz = Math.max(-4, Math.min(4, this.focusZ * 0.22));
      desiredPos = new THREE.Vector3(cx, 38, 37 + cz);
      desiredLook = new THREE.Vector3(cx * 0.45 + sx, sy, cz * 0.45 + 1);
    }

    const lerpAmt = Math.min(1, dt * (this.introCamPos || this.cameraMode === 'third_person' ? 4.8 : 3.8));
    this.camera.position.lerp(desiredPos, lerpAmt);
    this.camLookCur.lerp(desiredLook, lerpAmt * 1.25);
    this.camera.lookAt(this.camLookCur);

    // Weather animation & lighting tint
    if (this.weatherState.remaining > 0) {
      this.weatherState.remaining -= dt;
      if (this.weatherState.type === 'rain' || this.weatherState.type === 'snow') {
        const speedY = this.weatherState.type === 'rain' ? 32 : 7;
        const driftX = this.weatherState.type === 'rain' ? -4 : Math.sin(performance.now() * 0.002) * 3;
        const pos = this.weatherPositions;
        for (let i = 0; i < pos.length; i += 3) {
          pos[i] += driftX * dt;
          pos[i + 1] -= speedY * dt;
          if (pos[i + 1] < 0) {
            pos[i + 1] = 22 + Math.random() * 4;
            pos[i] = (Math.random() - 0.5) * 64;
          }
        }
        (this.weatherPoints.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      }

      if (this.weatherState.type === 'rain') this.ambientLight.color.lerp(new THREE.Color('#8AB4F8'), dt * 3);
      else if (this.weatherState.type === 'snow') this.ambientLight.color.lerp(new THREE.Color('#DDF3FF'), dt * 3);
      else if (this.weatherState.type === 'heat') this.ambientLight.color.lerp(new THREE.Color('#FFCC80'), dt * 3);
      else if (this.weatherState.type === 'fog') this.ambientLight.color.lerp(new THREE.Color('#CBD5E1'), dt * 3);

      if (this.weatherState.remaining <= 0) {
        this.weatherState.type = 'none';
        this.weatherPoints.visible = false;
      }
    } else if (this.discoActive) {
      const hue = (nowSec * 0.45) % 1;
      this.ambientLight.color.setHSL(hue, 0.45, 0.72);
    } else {
      this.ambientLight.color.lerp(new THREE.Color('#FFFFFF'), dt * 2.5);
    }

    this.renderer.render(this.scene, this.camera);
  }

  public worldToScreen(x: number, y: number, z: number): { x: number; y: number; visible: boolean } {
    const v = new THREE.Vector3(x, y, z);
    v.project(this.camera);
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    return {
      x: (v.x * 0.5 + 0.5) * w,
      y: (-v.y * 0.5 + 0.5) * h,
      visible: v.z < 1,
    };
  }

  public handleResize = () => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };
}
