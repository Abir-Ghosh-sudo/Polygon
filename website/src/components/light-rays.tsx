"use client";

import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

type RaysOrigin = "top-center" | "top-left" | "top-right" | "left" | "right" | "bottom-center";

interface LightRaysProps {
  raysOrigin?: RaysOrigin;
  raysColor?: string;
  raysSpeed?: number;
  lightSpread?: number;
  rayLength?: number;
  followMouse?: boolean;
  mouseInfluence?: number;
  noiseAmount?: number;
  distortion?: number;
  className?: string;
}

function rgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16) / 255) as [number, number, number];
}

export function LightRays({
  raysOrigin = "top-center",
  raysColor = "#8b5cf6",
  raysSpeed = 0.7,
  lightSpread = 1.15,
  rayLength = 1.6,
  followMouse = true,
  mouseInfluence = 0.12,
  noiseAmount = 0.025,
  distortion = 0.035,
  className = "",
}: LightRaysProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: Renderer | undefined;
    let frame = 0;
    let observer: ResizeObserver | undefined;
    let pointer = { x: 0.5, y: 0.5 };
    let smooth = { x: 0.5, y: 0.5 };
    let disposed = false;

    const init = () => {
      if (disposed || !element.clientWidth || !element.clientHeight) return;
      renderer = new Renderer({ alpha: true, antialias: false, dpr: Math.min(window.devicePixelRatio || 1, 1.6) });
      const gl = renderer.gl;
      gl.canvas.style.cssText = "display:block;width:100%;height:100%;";
      element.replaceChildren(gl.canvas);

      const vertex = `
        attribute vec2 position;
        varying vec2 vUv;
        void main(){ vUv=position*.5+.5; gl_Position=vec4(position,0.,1.); }
      `;
      const fragment = `
        precision highp float;
        uniform float iTime; uniform vec2 iResolution; uniform vec2 rayPos; uniform vec2 rayDir;
        uniform vec3 raysColor; uniform float raysSpeed; uniform float lightSpread; uniform float rayLength;
        uniform vec2 mousePos; uniform float mouseInfluence; uniform float noiseAmount; uniform float distortion;
        varying vec2 vUv;
        float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        void main(){
          vec2 p=gl_FragCoord.xy;
          vec2 delta=p-rayPos;
          float dist=length(delta);
          vec2 dir=normalize(delta);
          vec2 aim=normalize(mousePos*iResolution-rayPos);
          vec2 axis=normalize(mix(rayDir,aim,mouseInfluence));
          float angle=dot(dir,axis)+distortion*sin(iTime*.7+dist*.008);
          float spread=pow(max(angle,0.),1./max(lightSpread,.01));
          float fall=1.-smoothstep(0.,max(iResolution.x,iResolution.y)*rayLength,dist);
          float beams=.48+.25*sin(angle*36.-iTime*raysSpeed*1.4)+.2*cos(angle*61.+iTime*raysSpeed);
          float glow=pow(max(beams,0.),2.)*spread*fall;
          float grain=(hash(p*.08+iTime)-.5)*noiseAmount;
          vec3 color=raysColor*glow*1.65;
          gl_FragColor=vec4(max(color+grain,0.),clamp(glow*.75,0.,.42));
        }
      `;
      const origin: Record<RaysOrigin, [number, number, number, number]> = {
        "top-center":[.5,-.18,0,1], "top-left":[0,-.15,.7,.7], "top-right":[1,-.15,-.7,.7],
        left:[-.18,.5,1,0], right:[1.18,.5,-1,0], "bottom-center":[.5,1.18,0,-1],
      };
      const uniforms = {
        iTime:{value:0}, iResolution:{value:[1,1]}, rayPos:{value:[0,0]}, rayDir:{value:[0,1]},
        raysColor:{value:rgb(raysColor)}, raysSpeed:{value:raysSpeed}, lightSpread:{value:lightSpread},
        rayLength:{value:rayLength}, mousePos:{value:[.5,.5]}, mouseInfluence:{value:followMouse?mouseInfluence:0},
        noiseAmount:{value:noiseAmount}, distortion:{value:distortion},
      };
      const mesh = new Mesh(gl,{geometry:new Triangle(gl),program:new Program(gl,{vertex,fragment,uniforms,transparent:true,depthTest:false})});
      const resize = () => {
        if (!renderer) return;
        renderer.setSize(element.clientWidth,element.clientHeight);
        const dpr=renderer.dpr, w=element.clientWidth*dpr, h=element.clientHeight*dpr;
        uniforms.iResolution.value=[w,h];
        const [x,y,dx,dy]=origin[raysOrigin];
        uniforms.rayPos.value=[x*w,y*h]; uniforms.rayDir.value=[dx,dy];
      };
      const move=(event:PointerEvent)=>{const rect=element.getBoundingClientRect();pointer={x:(event.clientX-rect.left)/rect.width,y:(event.clientY-rect.top)/rect.height};};
      const draw=(time:number)=>{if(disposed||!renderer)return;uniforms.iTime.value=time*.001;smooth.x+=(pointer.x-smooth.x)*.035;smooth.y+=(pointer.y-smooth.y)*.035;uniforms.mousePos.value=[smooth.x,1-smooth.y];renderer.render({scene:mesh});frame=requestAnimationFrame(draw);};
      observer=new ResizeObserver(resize);observer.observe(element);resize();
      element.addEventListener("pointermove",move,{passive:true});
      frame=requestAnimationFrame(draw);
      return ()=>{element.removeEventListener("pointermove",move);};
    };
    let removePointer:(()=>void)|undefined;
    removePointer=init();
    return ()=>{disposed=true;cancelAnimationFrame(frame);observer?.disconnect();removePointer?.();renderer?.gl.getExtension("WEBGL_lose_context")?.loseContext();element.replaceChildren();};
  },[raysOrigin,raysColor,raysSpeed,lightSpread,rayLength,followMouse,mouseInfluence,noiseAmount,distortion]);

  return <div ref={host} aria-hidden="true" className={`light-rays ${className}`} />;
}
