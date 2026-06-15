/*
After Effects ExtendScript - Task 1: Opening Sequence (skeleton)
Creates a starter composition with title/subtitle and several placeholder effect layers.
Usage: After Effects -> File > Scripts > Run Script File... -> select this file
*/

#target aftereffects
app.beginUndoGroup("AE_Final_Task1_OpenSequence");

try {
    // create comp
    var comp = app.project.items.addComp("创意修行录_片头", 1920, 1080, 1, 12, 25);
    comp.bgColor = [0.1, 0.1, 0.1];

    // background solid
    var bgSolid = comp.layers.addSolid([0.18, 0.18, 0.18], "BG_背景", comp.width, comp.height, comp.pixelAspect);

    // brush/mask effect placeholder
    var brushSolid = comp.layers.addSolid([0, 0, 0], "FX_毛笔墨迹", comp.width, comp.height, comp.pixelAspect);
    var blurEffect = brushSolid.Effects.addProperty("ADBE Gaussian Blur 2");
    var blurAmount = blurEffect.property(1); // blur amount
    blurAmount.setValue(80);
    blurAmount.setValueAtTime(0, 0);
    blurAmount.setValueAtTime(0.5, 40);
    blurAmount.setValueAtTime(1, 80);
    blurAmount.setValueAtTime(2, 50);

    brushSolid.opacity.setValueAtTime(0, 100);
    brushSolid.opacity.setValueAtTime(2, 50);
    brushSolid.opacity.setValueAtTime(2.5, 0);

    // title text
    var titleText = comp.layers.addText("创意修行录");
    titleText.property("Position").setValue([comp.width/2, comp.height/2 - 150]);

    var titleTextDoc = new TextDocument("创意修行录");
    titleTextDoc.font = "Arial-BoldMT"; // fallback font
    titleTextDoc.fontSize = 96;
    titleTextDoc.fillColor = [0.827, 0.686, 0.216];
    titleText.property("ADBE Text Properties").property("ADBE Text Document").setValue(titleTextDoc);

    titleText.opacity.setValueAtTime(0, 0);
    titleText.opacity.setValueAtTime(2, 0);
    titleText.opacity.setValueAtTime(3, 100);

    titleText.scale.setValueAtTime(2, [50,50]);
    titleText.scale.setValueAtTime(3.5, [100,100]);
    titleText.rotation.setValueAtTime(2, 45);
    titleText.rotation.setValueAtTime(3.5, 0);

    // subtitle
    var subtitleText = comp.layers.addText("和我一起探索数字艺术");
    subtitleText.property("Position").setValue([comp.width/2, comp.height/2 + 100]);
    var subTextDoc = new TextDocument("和我一起探索数字艺术");
    subTextDoc.font = "ArialMT";
    subTextDoc.fontSize = 48;
    subTextDoc.fillColor = [1,1,1];
    subtitleText.property("ADBE Text Properties").property("ADBE Text Document").setValue(subTextDoc);

    subtitleText.opacity.setValueAtTime(0, 0);
    subtitleText.opacity.setValueAtTime(5, 0);
    subtitleText.opacity.setValueAtTime(5.5, 100);

    subtitleText.position.setValueAtTime(5, [comp.width/2, comp.height/2 + 150]);
    subtitleText.position.setValueAtTime(5.5, [comp.width/2, comp.height/2 + 100]);

    // decorative circle
    var decor = comp.layers.addSolid([0.827,0.686,0.216], "FX_旋转圆形", 200, 200, comp.pixelAspect);
    decor.property("Position").setValue([comp.width/2 + 350, comp.height/2 - 100]);
    decor.rotation.setValueAtTime(5, 0);
    decor.rotation.setValueAtTime(10, 360);

    // glow layer
    var glow = comp.layers.addSolid([1,0.843,0.2], "FX_光晕", 400, 400, comp.pixelAspect);
    glow.property("Position").setValue([comp.width/2 - 200, comp.height/2 - 150]);
    var glowBlur = glow.Effects.addProperty("ADBE Gaussian Blur 2");
    glowBlur.property(1).setValue(80);
    glow.blendingMode = BlendingMode.SCREEN;
    glow.opacity.setValueAtTime(0, 0);
    glow.opacity.setValueAtTime(1, 40);
    glow.opacity.setValueAtTime(8, 50);
    glow.opacity.setValueAtTime(10, 20);
    glow.opacity.setValueAtTime(12, 0);

    alert("片头骨架已创建：请导入素材并调整关键帧/蒙版/字体以完成作品。");
} catch (e) {
    alert("脚本执行出错：" + e.message);
}
app.endUndoGroup();
