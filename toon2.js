ObjC.import('CoreImage');ObjC.import('Foundation');ObjC.import('AppKit');ObjC.import('Vision');
function F(name,img,params){const f=$.CIFilter.filterWithName(name);if(img)f.setValueForKey(img,'inputImage');for(const k in params)f.setValueForKey(params[k],k);return f.outputImage}
const num=n=>$.NSNumber.numberWithDouble(n);
function save(img,ext,path){const ctx=$.CIContext.context;const cg=ctx.createCGImageFromRect(img,ext);if(!cg)throw new Error('cg null '+path);const rep=$.NSBitmapImageRep.alloc.initWithCGImage(cg);rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG,$()).writeToFileAtomically(path,true)}
function run(argv){
 const src=$.CIImage.imageWithContentsOfURL($.NSURL.fileURLWithPath(argv[0]));const ext=src.extent;
 // masque de la personne (Vision)
 let mask=null;
 try{const req=$.VNGeneratePersonSegmentationRequest.alloc.init;req.qualityLevel=0;
  const h=$.VNImageRequestHandler.alloc.initWithCIImageOptions(src,$());h.performRequestsError($([req]),null);
  const pb=req.results.objectAtIndex(0).pixelBuffer;let m=$.CIImage.imageWithCVPixelBuffer(pb);
  const sx=ext.size.width/m.extent.size.width,sy=ext.size.height/m.extent.size.height;mask=m.imageByApplyingTransform($.CGAffineTransformMakeScale(sx,sy));
  mask=F("CIGaussianBlur",F("CIMorphologyMinimum",mask,{inputRadius:num(3)}),{inputRadius:num(2)}).imageByCroppingToRect(ext);save(mask,ext,argv[1].replace(".png","-mask.png"))}catch(e){return "maskerr "+e}
 // corriger la lumière verte du poster
 let base=F('CITemperatureAndTint',src,{inputNeutral:$.CIVector.vectorWithXY(6000,-30),inputTargetNeutral:$.CIVector.vectorWithXY(6500,0)});
 base=F('CIColorMatrix',base,{inputGVector:$.CIVector.vectorWithXYZW(0.07,0.87,0.06,0)});
 // grands yeux façon dessin animé
 if(+argv[5]){for(const [x,y] of [[225,300],[382,300]])base=F('CIBumpDistortion',base,{inputCenter:$.CIVector.vectorWithXY(x,ext.size.height-y),inputRadius:num(62),inputScale:num(+argv[5])});base=base.imageByCroppingToRect(ext)}
 // peinture lisse : réduire, médiane, agrandir
 let s=F('CILanczosScaleTransform',base,{inputScale:num(0.5),inputAspectRatio:num(1)});
 for(let i=0;i<+argv[2];i++)s=F('CIMedianFilter',s,{});
 s=F('CILanczosScaleTransform',s,{inputScale:num(2),inputAspectRatio:num(1)}).imageByCroppingToRect(ext);
 s=F('CINoiseReduction',s,{inputNoiseLevel:num(0.04),inputSharpness:num(0.6)});
 s=F('CIVibrance',s,{inputAmount:num(0.35)});
 s=F('CIColorControls',s,{inputSaturation:num(1.08),inputContrast:num(1.04),inputBrightness:num(0.03)});
 s=F('CIColorPosterize',s,{inputLevels:num(+argv[3])});
 s=F('CIUnsharpMask',s,{inputRadius:num(2.5),inputIntensity:num(0.6)});
 // contours fins et légers
 let lines=F('CILineOverlay',base,{inputNRNoiseLevel:num(0.09),inputNRSharpness:num(0.5),inputEdgeIntensity:num(0.9),inputThreshold:num(0.32),inputContrast:num(30)});
 lines=F('CIColorMatrix',lines,{inputAVector:$.CIVector.vectorWithXYZW(0,0,0,+argv[4])});
 let out=F('CISourceOverCompositing',lines,{inputBackgroundImage:s}).imageByCroppingToRect(ext);
 // fond doré uni à la place du décor
 if(mask){const bg=F('CIRadialGradient',null,{inputCenter:$.CIVector.vectorWithXY(ext.size.width/2,ext.size.height*0.62),inputRadius0:num(40),inputRadius1:num(ext.size.width*0.75),inputColor0:$.CIColor.colorWithRedGreenBlue(0.42,0.33,0.2),inputColor1:$.CIColor.colorWithRedGreenBlue(0.08,0.06,0.09)}).imageByCroppingToRect(ext);
  out=F('CIBlendWithMask',out,{inputBackgroundImage:bg,inputMaskImage:mask})}
 save(out,ext,argv[1]);return mask?'ok+mask':'ok (no mask)';
}
