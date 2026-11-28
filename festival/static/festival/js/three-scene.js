export function startThreeScene(getState) {
  const THREE = window.THREE;
  if (!THREE) {
    document.body.classList.add("webgl-unavailable");
    console.warn("Three.js did not load; continuing without the WebGL background.");
    return;
  }

  try {
  function createSculptedShellGeometry() {
    const turns = 3.1 * Math.PI;
    const segU = 240;
    const segV = 40;
    const positions = [];
    const coords = [];
    const indices = [];

    for (let i = 0; i <= segU; i++) {
      const u = i / segU;
      const theta = u * turns;
      const spiralR = 0.09 * Math.exp(0.25 * theta);
      const scallop = 1.0 + 0.14 * Math.sin(theta * 14.0);
      const tubeR = spiralR * 0.56 * scallop;
      const cx = spiralR * Math.cos(theta);
      const cy = spiralR * Math.sin(theta);

      for (let j = 0; j <= segV; j++) {
        const v = j / segV;
        const phi = (v - 0.5) * Math.PI * 1.55;
        const rib = 1.0 + 0.09 * Math.cos(phi * 16.0 + theta * 2.0);
        const radialOffset = Math.cos(phi) * tubeR * rib;
        const depthOffset = Math.sin(phi) * tubeR * 0.72 * rib;

        const px = cx + Math.cos(theta) * radialOffset;
        const py = cy + Math.sin(theta) * radialOffset;
        const pz = depthOffset + (u - 0.5) * 0.14;

        positions.push(px, py, pz);
        coords.push(u, v);
      }
    }

    for (let i = 0; i < segU; i++) {
      for (let j = 0; j < segV; j++) {
        const a = i * (segV + 1) + j;
        const b = a + segV + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("aUv", new THREE.Float32BufferAttribute(coords, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  function gl() {
    const cv = document.querySelector("#gl");
    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    R.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const S = new THREE.Scene();
    const C = new THREE.PerspectiveCamera(45, 1, .1, 60);
    C.position.z = 7;

    const U = {
      uT: { value: 0 },
      uD: { value: 0 },
      uR: { value: new THREE.Vector2(1, 1) },
      uM: { value: new THREE.Vector2() }
    };

    const bg = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: U,
        depthTest: false,
        depthWrite: false,
        vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,.9999,1.);}",
        fragmentShader: `precision highp float;varying vec2 vUv;uniform float uT,uD;uniform vec2 uR,uM;
          float cs(vec2 p){float v=0.;vec2 q=p;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.5+uT*.5),cos(q.x*1.3-uT*.4))*.5;v+=pow(1.-abs(sin(q.x*2.1)+sin(q.y*2.1))*.5,8.);}return v;}
          void main(){vec2 uv=vUv,p=(uv-.5)*vec2(uR.x/uR.y,1.);float d=uD+(1.-uv.y)*.3;
          vec3 col=mix(vec3(0.,.3,.4),vec3(.01,.1,.2),smoothstep(0.,.45,d));col=mix(col,vec3(.004,.016,.04),smoothstep(.3,1.,d));
          float k=p.x-p.y*.5+uM.x*.15,ry=(sin(k*10.+uT*.2)*.5+.5)*(sin(k*23.-uT*.15)*.5+.5);float lit=max(0.,1.-uD*1.8);
          col+=vec3(.1,.6,.65)*ry*.24*lit*smoothstep(-.4,.5,uv.y);col+=vec3(.2,.9,.85)*cs(p*2.+vec2(uM.x,uT*.05))*.08*max(0.,1.-uD*2.2)*uv.y;
          col*=1.-dot(p,p)*.55;gl_FragColor=vec4(col,1.);}`
      })
    );
    bg.frustumCulled = false;
    bg.renderOrder = -1;
    S.add(bg);

    const shellGeo = createSculptedShellGeometry();
    const shellMat = new THREE.ShaderMaterial({
      uniforms: {
        uT: U.uT,
        uD: U.uD
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      vertexShader: `
        attribute vec2 aUv;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        varying vec3 vLocalPos;
        void main() {
          vUv = aUv;
          vLocalPos = position;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vPosView = -mvPosition.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        varying vec3 vLocalPos;
        uniform float uT;
        uniform float uD;

        void main() {
          vec3 N = normalize(vNormalView);
          vec3 V = normalize(vPosView);
          float ndotv = abs(dot(N, V));
          float fresnel = pow(1.0 - ndotv, 2.2);

          float rad = length(vLocalPos.xy);
          float ang = atan(vLocalPos.y, vLocalPos.x);
          float spiralWave = sin(ang * 3.0 - log(max(rad, 0.04)) * 11.0 + uT * 1.1) * 0.5 + 0.5;
          float ribPulse = abs(sin(vUv.x * 88.0)) * abs(cos(vUv.y * 12.56637));

          vec3 abyssBlue = vec3(0.02, 0.16, 0.34);
          vec3 cyanGlow  = vec3(0.30, 0.93, 0.91);
          vec3 warmGold  = vec3(0.91, 0.72, 0.35);

          vec3 baseCol = mix(abyssBlue, cyanGlow, smoothstep(0.15, 0.95, spiralWave) * 0.65 + ribPulse * 0.25);
          baseCol = mix(baseCol, warmGold, pow(ribPulse, 3.0) * 0.55 + fresnel * 0.28);

          float edgeFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
          float rimBlend = mix(0.55, 0.88, clamp(ndotv * 0.7 + fresnel * 0.45, 0.0, 1.0));
          float depthDim = mix(0.86, 0.52, clamp(uD * 0.75, 0.0, 1.0));
          float alpha = edgeFade * rimBlend * depthDim;

          vec3 glow = baseCol * (0.85 + 0.35 * sin(uT * 1.4 + rad * 4.0));
          gl_FragColor = vec4(glow, alpha);
        }
      `
    });

    const sh = new THREE.Group();
    sh.add(new THREE.Mesh(shellGeo, shellMat));
    S.add(sh);

    const M = 700, pa = new Float32Array(M * 3);
    for (let i = 0; i < M; i++) {
      pa[i * 3] = (Math.random() - .5) * 22;
      pa[i * 3 + 1] = (Math.random() - .5) * 14;
      pa[i * 3 + 2] = Math.random() * 10 - 5;
    }
    const c2 = document.createElement("canvas");
    c2.width = c2.height = 32;
    const x = c2.getContext("2d");
    const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, "#fff");
    gr.addColorStop(.3, "#7ffcf0aa");
    gr.addColorStop(1, "#0000");
    x.fillStyle = gr;
    x.fillRect(0, 0, 32, 32);

    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pa, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({
      size: .16, map: new THREE.CanvasTexture(c2), transparent: true,
      opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    S.add(pts);

    function rs() {
      const w = window.innerWidth, h = window.innerHeight;
      R.setSize(w, h, false);
      C.aspect = w / h;
      C.updateProjectionMatrix();
      U.uR.value.set(w, h);
    }
    rs();
    window.addEventListener("resize", rs);

    let sp = 0, cx = 0, cy = 0, sc = 1.6, ro = 0, t0 = performance.now(), raf = null;
    function loop() {
      const t = (performance.now() - t0) / 1000;
      const { home, mx, my, RM } = getState();
      const H = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = window.scrollY / H, asp = C.aspect;
      const tgt = home ? Math.min(1, window.scrollY / (window.innerHeight * .8)) : 1;
      sp += (tgt - sp) * .06;

      const hw = 2.9 * asp * (asp < 1 ? .55 : .8);
      cx += ((sp * hw) - cx) * .08;
      cy += ((-.1 * sp + Math.sin(t * .4) * .12 - p * .6) - cy) * .08;
      sc += ((1.35 - sp * .55) - sc) * .08;

      sh.position.set(cx, cy, -1.6 + sp * 2);
      sh.scale.setScalar(sc * 0.96);
      if (!RM) ro += 0.0018;
      sh.rotation.set(-0.35 + my * 0.45, mx * 0.8 + Math.sin(t * 0.3) * 0.14, ro);

      for (let i = 0; i < M; i++) {
        if (!RM) pa[i * 3 + 1] += .004 + (i % 5) * .0012;
        if (pa[i * 3 + 1] > 7) pa[i * 3 + 1] = -7;
      }
      pg.attributes.position.needsUpdate = true;
      pts.rotation.y = mx * .08;

      C.position.x += (mx * .6 - C.position.x) * .04;
      C.position.y += (-my * .4 - C.position.y) * .04;
      C.lookAt(0, 0, 0);

      U.uT.value = t;
      U.uD.value = p;
      U.uM.value.set(mx, my);
      document.querySelector("#dm").textContent = "− " + Math.round(p * 11000).toLocaleString() + " m";
      R.render(S, C);
      raf = requestAnimationFrame(loop);
    }

    raf = requestAnimationFrame(loop);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
      else if (!document.hidden && !raf) raf = requestAnimationFrame(loop);
    });
  }
    gl();
  } catch (error) {
    document.body.classList.add("webgl-unavailable");
    console.warn("WebGL background unavailable; continuing without it.", error);
  }
}
