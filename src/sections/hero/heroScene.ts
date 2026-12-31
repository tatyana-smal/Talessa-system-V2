/**
 * Анімована картина hero на WebGL.
 * Десктоп: стіна, картинка з котом і м'який градієнт під текстом, зібрані так само, як нерухоме
 * зображення `hero-full(-dark).webp`. Планшет і телефон: рухається сама готова картинка
 * `hero-full-tablet/-mobile(-dark).webp`; де на ній лежить кот із рослиною, задає `PLACE`.
 * Рухи (дихання кота, пара, листя, тіні) спільні для всіх розмірів і тем.
 * Числа рухів — пікселі картинки з котом 1774 × 887 та координати макета Figma (1440 × 560.95).
 */

export type HeroTheme = "light" | "dark";

export type HeroLayout = "desktop" | "tablet" | "mobile";

export interface HeroSources {
  /** Десктоп: картинка з котом; планшет і телефон: уся готова картинка hero. */
  picture: string;
  /** Тло зі стіною; лише для десктопа. */
  wall?: string;
  mask: string;
}

/**
 * Де на готовій картинці лежить картинка з котом: піксель картинки = `q * [sx, sy] + [tx, ty]`.
 * Значення знайдено суміщенням контурів; якщо картинку замінити, їх треба порахувати наново.
 */
const PLACE = {
  tablet: {
    size: [1536, 784],
    light: [0.7552, 0.8832, 396.58, -1],
    dark: [0.8838, 0.8867, 298.94, -2.968],
  },
  mobile: {
    size: [780, 1234],
    light: [0.63, 0.8817, -168.6, 450.018],
    dark: [0.801, 0.7998, -332.61, 523.118],
  },
} as const;

/** Градієнт під текстом із макета: прямокутник, напрям і точки [позиція, прозорість, номер кольору]. */
const GRADIENT = {
  light: {
    rect: [88, 42.6, 768],
    axis: [1, 0],
    rgb: ["254 235 207", "254 235 207"],
    stops: [[0, 0, 0], [0.1015, 0.5, 1], [0.1469, 1, 1], [0.75, 1, 1], [0.8229, 0.9, 1], [0.8702, 0.6, 1], [1, 0, 1]],
  },
  dark: {
    rect: [32, 42.6, 854],
    axis: [1.03644, -0.03627],
    rgb: ["64 37 22", "64 37 22"],
    stops: [[0, 0, 0], [0.0433, 0.5, 1], [0.0817, 0.794, 1], [0.2067, 1, 1], [0.75, 1, 1], [0.8229, 0.9, 1], [0.8702, 0.6, 1], [1, 0, 1]],
  },
} as const;

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

/** Шум і форми, спільні для обох шейдерів. */
const HELPERS = `precision highp float;
uniform float uTime,uDark,uAmp;
const vec2 PIC=vec2(1774.,887.);
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .55*noise(p)+.3*noise(p*2.1)+.15*noise(p*4.3);}
float blob(vec2 q,vec2 c,vec2 r){return 1.-smoothstep(.55,1.2,length((q-c)/r));}
// a leaf turns a little around the point where it meets its stem
vec2 leaf(vec2 q,vec2 c,vec2 r,vec2 pivot,float amp,float speed,float phase){
 float w=blob(q,c,r);
 float gust=.65+.35*sin(uTime*.31+phase*.6);
 float angle=amp*gust*(sin(uTime*speed+phase)+.35*sin(uTime*speed*2.3+phase*1.7));
 vec2 d=q-pivot;
 return vec2(-d.y,d.x)*angle*w;}
// slow drift of the leaf shadows on the wall; p is in artboard units
vec2 shadowDrift(vec2 p){
 vec2 drift=(vec2(noise(p*.007+vec2(uTime*.16,0.)),noise(p*.007+vec2(7.,uTime*.13)))-.5)*vec2(18.,10.)
   +vec2(sin(uTime*.55+p.y*.012),.4*sin(uTime*.42+p.x*.01))*2.2;
 return drift*uAmp;}
float shadowFlicker(vec2 p){
 return 1.+uAmp*(noise(p*.011-vec2(uTime*.28,uTime*.12))-.5)*mix(.10,.15,uDark);}
// breathing: quicker in, slower out, only the back and side move
vec2 breathing(vec2 q){
 float cycle=fract(uTime/4.4);
 float breath=cycle<.4?smoothstep(0.,.4,cycle):1.-smoothstep(.4,.95,cycle);
 float cat=(1.-smoothstep(.25,1.,length((q-vec2(795.,552.))/vec2(250.,118.))))*(1.-smoothstep(590.,665.,q.y));
 return (vec2(0.,5.5)-(q-vec2(795.,640.))*.014)*cat*breath*uAmp;}
vec2 leaves(vec2 q){
 return leaf(q,vec2(648.,82.),vec2(100.,105.),vec2(718.,52.),.026,1.35,0.)
   +leaf(q,vec2(785.,168.),vec2(135.,170.),vec2(890.,92.),.019,1.05,1.3)
   +leaf(q,vec2(935.,328.),vec2(115.,135.),vec2(985.,232.),.027,1.28,2.6)*(1.-smoothstep(1025.,1060.,q.x))
   +leaf(q,vec2(1138.,88.),vec2(115.,120.),vec2(1168.,200.),.020,.95,3.9)
   +leaf(q,vec2(1305.,262.),vec2(118.,160.),vec2(1298.,125.),.019,1.12,5.1)
   +leaf(q,vec2(1565.,150.),vec2(220.,190.),vec2(1430.,295.),.014,1.45,.8)
   +leaf(q,vec2(1690.,690.),vec2(200.,245.),vec2(1810.,910.),.022,1.2,4.4);}
// steam above the mug, painted over the colour that is already there
vec4 steamed(vec2 q,vec4 color){
 float h=(503.-q.y)/270.;
 if(h<=0.||h>=1.) return color;
 float x=q.x-1275.-sin(h*5.2-uTime*.85)*24.*h-(noise(vec2(h*3.-uTime*.35,4.))-.5)*50.*h;
 float envelope=exp(-pow(x/(34.+52.*h),2.)*1.6)*smoothstep(0.,.12,h)*(1.-smoothstep(.38,1.,h));
 float w1=fbm(vec2(x*.034+h*1.4,q.y*.011+uTime*.52));
 float w2=fbm(vec2(x*.055-uTime*.08+9.,q.y*.017+uTime*.74));
 float a=envelope*(smoothstep(.42,.78,w1)*.8+smoothstep(.5,.85,w2)*.5);
 a=clamp(a*mix(1.05,.6,uDark)*uAmp,0.,.8)*color.a;
 vec3 steam=mix(vec3(1.,.985,.965),vec3(.97,.87,.77),uDark);
 return vec4(steam*a,a)+color*(1.-a);}
`;

const DESKTOP = `${HELPERS}
uniform sampler2D uWall,uPicture,uMask,uGradient;
uniform vec2 uRes;
uniform vec3 uRect;uniform vec2 uAxis;
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uRes*vec2(1440.,560.95);
 vec2 drift=shadowDrift(p); // shared by both wall layers
 float flicker=shadowFlicker(p);
 vec4 color=vec4(0.);
 vec2 wp=p-vec2(0.,43.);
 if(wp.y>=0.){
  vec2 b=vec2(wp.x/1440.*1774.,(wp.y+101.)/720.*887.);
  float plant=blob(b,vec2(70.,730.),vec2(210.,250.));
  vec2 s=b+drift*1.23*(1.-plant);
  s-=leaf(b,vec2(80.,710.),vec2(200.,240.),vec2(0.,920.),.022*uAmp,1.15,2.);
  color=vec4(texture2D(uWall,s/PIC).rgb*mix(flicker,1.,plant),1.);
 }
 vec2 n=p-vec2(653.95,0.);
 if(n.x>=0.&&n.x<=784.03&&n.y<=560.55){
  vec2 q=vec2((n.x+167.6)/1122.4*1774.,n.y/560.6*887.);
  vec2 mask=texture2D(uMask,q/PIC).rg;
  float wall=mask.r*smoothstep(85.,115.,q.y);
  vec2 s=q+drift*1.58*wall+breathing(q)-leaves(q)*mask.g*uAmp;
  vec4 picture=texture2D(uPicture,s/PIC);
  picture.rgb*=mix(1.,flicker,wall);
  color=steamed(q,picture+color*(1.-picture.a));
 }
 vec2 g=p-uRect.xy;
 if(g.x>=0.&&g.x<=uRect.z&&g.y>=0.&&g.y<=519.){
  vec4 shade=texture2D(uGradient,vec2(clamp(g.x/uRect.z*uAxis.x+uAxis.y,0.,1.),.5));
  color=shade+color*(1.-shade.a);
 }
 gl_FragColor=color;
}`;

// narrow screens: the finished picture itself moves; q is the same spot on the cat picture
const NARROW = `${HELPERS}
uniform sampler2D uPicture,uMask;
uniform vec2 uRes,uSize;uniform vec4 uPlace;
void main(){
 vec2 c=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uRes*uSize;
 vec2 q=(c-uPlace.zw)/uPlace.xy;
 if(q.x<0.||q.y<0.||q.x>PIC.x||q.y>PIC.y){gl_FragColor=texture2D(uPicture,c/uSize);return;}
 vec2 p=vec2(q.x*1122.4/1774.-167.6+653.95,q.y*560.6/887.);
 vec2 mask=texture2D(uMask,q/PIC).rg;
 float wall=mask.r*smoothstep(85.,115.,q.y);
 vec2 shift=shadowDrift(p)*1.58*wall+breathing(q)-leaves(q)*mask.g*uAmp;
 vec4 color=texture2D(uPicture,(c+shift*uPlace.xy)/uSize);
 color.rgb*=mix(1.,shadowFlicker(p),wall);
 gl_FragColor=steamed(q,color);
}`;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Hero image failed to load: ${src}`));
    image.src = src;
  });

function gradientStrip(theme: HeroTheme) {
  const { rgb, stops } = GRADIENT[theme];
  const strip = document.createElement("canvas");
  strip.width = 1024;
  strip.height = 1;
  const context = strip.getContext("2d")!;
  const gradient = context.createLinearGradient(0, 0, strip.width, 0);
  for (const [position, alpha, index] of stops) gradient.addColorStop(position, `rgb(${rgb[index]} / ${alpha})`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, strip.width, 1);
  return strip;
}

export interface HeroScene {
  /** Завантажує текстури теми (один раз). */
  load: (theme: HeroTheme, sources: HeroSources) => Promise<void>;
  /** Малює кадр: `time` у секундах, `amplitude` 0 — нерухома картина, 1 — повний рух. */
  draw: (theme: HeroTheme, time: number, amplitude: number) => void;
}

/** Повертає `null`, якщо браузер не дає WebGL з апаратним прискоренням: тоді лишається нерухома картинка. */
export function createHeroScene(canvas: HTMLCanvasElement, layout: HeroLayout): HeroScene | null {
  const place = layout === "desktop" ? null : PLACE[layout];
  const gl = canvas.getContext("webgl", {
    premultipliedAlpha: true,
    antialias: false,
    // без відеокарти кожен кадр рахував би процесор, і сторінка гальмувала б
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, place ? NARROW : DESKTOP]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // один трикутник на весь canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const resolution = uniform("uRes"), time = uniform("uTime"), dark = uniform("uDark"), amp = uniform("uAmp");
  const rect = uniform("uRect"), axis = uniform("uAxis");
  const size = uniform("uSize"), spot = uniform("uPlace");
  const samplers = place ? ["uPicture", "uMask"] : ["uWall", "uPicture", "uMask", "uGradient"];
  samplers.forEach((name, unit) => gl.uniform1i(uniform(name), unit));

  const texture = (image: TexImageSource, premultiply: boolean) => {
    const result = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, result);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return result;
  };

  const loaded = new Map<HeroTheme, WebGLTexture[]>();
  const loading = new Map<HeroTheme, Promise<void>>();

  return {
    load(theme, sources) {
      let task = loading.get(theme);
      if (!task) {
        const files = place ? [sources.picture, sources.mask] : [sources.wall!, sources.picture, sources.mask];
        task = Promise.all(files.map(loadImage)).then((images) => {
          loaded.set(
            theme,
            place
              ? [texture(images[0], true), texture(images[1], false)]
              : [texture(images[0], true), texture(images[1], true), texture(images[2], false), texture(gradientStrip(theme), true)],
          );
        });
        task.catch(() => loading.delete(theme)); // наступна спроба завантажить знову
        loading.set(theme, task);
      }
      return task;
    },
    draw(theme, seconds, amplitude) {
      const textures = loaded.get(theme);
      if (!textures) return;
      const [fullWidth, fullHeight] = place ? place.size : [2000, 779];
      const width = Math.round(Math.min(canvas.clientWidth * (window.devicePixelRatio || 1), fullWidth));
      const height = Math.round((width * fullHeight) / fullWidth);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      textures.forEach((item, unit) => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, item);
      });
      gl.uniform2f(resolution, width, height);
      gl.uniform1f(time, seconds);
      gl.uniform1f(dark, theme === "dark" ? 1 : 0);
      gl.uniform1f(amp, amplitude);
      if (place) {
        gl.uniform2fv(size, place.size);
        gl.uniform4fv(spot, place[theme]);
      } else {
        gl.uniform3fv(rect, GRADIENT[theme].rect);
        gl.uniform2fv(axis, GRADIENT[theme].axis);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
