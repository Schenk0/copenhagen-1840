import {textiles} from './textiles'

// Keep the woven maps, skeleton and the street's lighting on one material.
// Work in the unposed cut so a turned cuff and its nap travel together.
export function residentCloth(){
  const material=textiles()
  const base=material.onBeforeCompile
  material.onBeforeCompile=function(shader,renderer){
    base.call(this,shader,renderer)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <alphamap_fragment>',`
        #include <alphamap_fragment>
        float velvet=0.;
        if(role==0.){
          // Turnover collars and cuffs on the fitted wool coats. Leave
          // the shirt, metal buttons and separate silk stock untouched.
          if(part==0.)velvet=smoothstep(1.462,1.479,cut.y);
          if(part==3.)velvet=1.-smoothstep(.918,.925,cut.y);
          dye*=1.-velvet*.48;
          thread*=1.-velvet*.64;
          // The pile on a hat is brushed finer than the broadcloth.
          if(part==1.){
            thread*=.48;
            dye*=vec3(.89,.926,.986);
          }else if(part==0.||part==3.||part==8.){
            // Side light catches brushed broadcloth on a larger scale
            // than the underlying weave. Lift the nap on the worn folds.
            vec3 brush=texture2D(normalMap,st*.87).rgb;
            float raised=clamp(3.21*(brush.b-.462),-.23,.23);
            dye*=1.+raised+.073*fleck;
            thread+=(brush.rg-.5)*1.14;
            roughnessValue=clamp(roughnessValue+.051*fleck-.16*raised,.76,.98);
          }
        }else if(role==15.){
          // Eleven checks around the 418 mm wide trouser pattern.
          // Both thread widths average out cleanly in the distance.
          vec2 repeat=st/.038;
          float warp=lineAt(repeat.x,.119);
          float weft=lineAt(repeat.y,.123);
          float light=lineAt(repeat.x+.205,.04)+lineAt(repeat.y+.205,.034);
          dye*=1.104-vec3(.314,.258,.224)*(warp+weft-.53*warp*weft)+.153*light;
        }else if(role==2.&&part==10.){
          // Saddle soap burnishes the exposed edges of the flap and
          // strap. The existing hide scan carries the scuffs.
          float rubbed=smoothstep(.285,.62,vColor.r);
          dye*=mix(vec3(.94,.88,.86),vec3(1.13,1.04,.982),rubbed);
          roughnessValue=clamp(roughnessValue+.09-.135*rubbed,.4,.79);
          thread*=.78;
        }else if(role==3.){
          // Small domed buttons and buckles should read as brass even
          // when their highlights are smaller than a pixel.
          roughnessValue+=.125*smoothstep(.55,3.8,vViewPosition.z);
        }else if(role==7.){
          // Warm sun-bleached tips on brown hair. The artist's silver
          // locks have much less red in proportion to blue, even in shade.
          float tips=1.-smoothstep(1.549,1.69,cut.y);
          float silver=smoothstep(.66,.86,vColor.b/max(.04,vColor.r));
          dye*=mix(1.+tips*vec3(.23,.18,.11),vec3(.971,1.012,1.113),silver);
          thread*=.69;
          // A coil pinned behind the crown, visible under the bonnet.
          float knot=smoothstep(.101,.125,-cut.z);
          vec2 lock=(cut.xy-vec2(.008,1.647))*vec2(14.,16.);
          float spiral=2.41*length(lock)+atan(lock.y,lock.x+.0001)/6.283;
          dye*=1.+knot*(.179-.55*lineAt(spiral,.163));
        }else if(role==4.||(role==5.&&part>=19.)){
          // The atlas has men in its upper row and women below, with
          // the two elder skins in column three. Match the neck dyes.
          if(st.x>.75)dye*=st.y>.5?vec3(1.56,1.64,1.79):vec3(.72);
          if(role==4.){
            vec2 tile=fract(st*vec2(4.,2.));
            vec2 f=vec2(tile.x-.651,abs(tile.y-.502));
            float old=step(.5,st.x)*(1.-step(.75,st.x));
            // Cool the hollow beneath the lid without flattening the
            // scanned lip colour or the shadow of a shaved jaw.
            vec2 lid=(f-vec2(-.063,.055))*vec2(45.,26.);
            float hollow=exp(-dot(lid,lid));
            dye*=vec3(.94,.977,1.034)-hollow*vec3(.144,.136,.075);
            thread*=.57;
            roughnessValue=max(.47,roughnessValue)+old*.044;
            if(old>.5){
              // These curves follow the atlas through smiles and blinks.
              // Fade the folds once the narrow channels are subpixel.
              float eye=f.x+.055+12.*(f.y-.053)*(f.y-.053);
              float smile=f.y-.026-.42*f.x+1.49*(f.x-.045)*(f.x-.045);
              float crease=(1.-smoothstep(.001,.008,abs(eye)))*(1.-smoothstep(.016,.039,abs(f.y-.053)));
              crease+=(1.-smoothstep(.001,.006,abs(smile)))*(1.-smoothstep(.022,.069,abs(f.x-.062)));
              float fine=1.-smoothstep(.006,.021,length(fwidth(f)));
              dye*=1.-fine*crease*vec3(.147,.189,.173);
            }
          }
        }else if(role==5.&&part==2.){
          dye*=vec3(.97,.949,.963);
        }
        diffuseColor.rgb=dye;
      `)
      .replace('#include <transmission_fragment>',`
        #include <transmission_fragment>
        if(role==0.||role==10.||role==12.||role==13.){
          // Short fibres scatter a broad lobe across the folds. Use
          // light already received by the cloth, including room shadows.
          float edge=1.-saturate(dot(normal,geometryViewDir));
          float along=abs(dot(tbn[1],geometryViewDir));
          float sheen=edge*(.29+.71*edge)*(.69+.49*along);
          float pile=part==1.?.84:.56+velvet*.87;
          if(role==10.||role==13.)pile=.32;
          if(role==12.)pile=.41;
          vec3 fibre=sqrt(max(dye,vec3(0.)));
          totalSpecular*=.62+.31*edge;
          totalSpecular+=pile*(.017+.19*sheen)*fibre*irradiance*RECIPROCAL_PI;
          totalSpecular+=reflectedLight.directDiffuse*pile*sheen*.54;
        }else if(role==7.){
          // Strands on the silhouette cover a fraction of a pixel at
          // walking distance. Soften the sharp white glints between them.
          float farHair=smoothstep(.67,2.95,vViewPosition.z);
          totalSpecular*=.77-.45*farHair;
          totalDiffuse+=irradiance*sqrt(max(dye,vec3(0.)))*(.036+.048*farHair)*RECIPROCAL_PI;
        }
      `)
  }
  return material
}
