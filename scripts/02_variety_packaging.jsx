/*
After Effects ExtendScript - Task 2: Variety/Show Packaging (skeleton)
Creates a composition with placeholder layers for text-bubbles, stickers, info-bar and a placeholder video instruction.
*/

#target aftereffects
app.beginUndoGroup("AE_Final_Task2_Variety");

try {
    var comp = app.project.items.addComp("综艺特效包装", 1920, 1080, 1, 120, 25);
    comp.bgColor = [0,0,0];

    // placeholder instruction layer (replace footage with your clip)
    var guide = comp.layers.addText("【请导入综艺视频并替换此占位层】");
    guide.property("Position").setValue([comp.width/2, comp.height/2]);
    var gDoc = new TextDocument("请导入综艺视频并替换此占位层");
    gDoc.fontSize = 40;
    gDoc.fillColor = [1,0.2,0.2];
    guide.property("ADBE Text Properties").property("ADBE Text Document").setValue(gDoc);
    guide.guideLayer = true;

    // sample bubble text
    var bubble = comp.layers.addText("哈哈哈 太搞笑了！");
    bubble.property("Position").setValue([300,150]);
    var bubDoc = new TextDocument("哈哈哈 太搞笑了！");
    bubDoc.fontSize = 48;
    bubDoc.fillColor = [1,1,0];
    bubble.property("ADBE Text Properties").property("ADBE Text Document").setValue(bubDoc);
    bubble.opacity.setValueAtTime(30,0);
    bubble.opacity.setValueAtTime(30.2,100);
    bubble.opacity.setValueAtTime(34,100);
    bubble.opacity.setValueAtTime(34.3,0);

    // sticker placeholder (emoji)
    var sticker = comp.layers.addText("😂");
    sticker.property("Position").setValue([200,200]);
    var stDoc = new TextDocument("😂");
    stDoc.fontSize = 96;
    sticker.property("ADBE Text Properties").property("ADBE Text Document").setValue(stDoc);
    sticker.opacity.setValueAtTime(15,0);
    sticker.opacity.setValueAtTime(15.2,100);

    // transition flash
    var flash = comp.layers.addSolid([1,1,1], "FX_转场闪白", comp.width, comp.height, comp.pixelAspect);
    flash.opacity.setValueAtTime(40,0);
    flash.opacity.setValueAtTime(40.1,100);
    flash.opacity.setValueAtTime(40.3,0);

    // info bar
    var infoBg = comp.layers.addSolid([0,0,0], "INFO_背景条", 640, 96, comp.pixelAspect);
    infoBg.property("Position").setValue([comp.width/2, comp.height - 80]);
    infoBg.opacity.setValue(85);
    var infoText = comp.layers.addText("嘉宾：XXX   身份：喜剧演员");
    infoText.property("Position").setValue([comp.width/2, comp.height - 80]);
    var iDoc = new TextDocument("嘉宾：XXX   身份：喜剧演员");
    iDoc.fontSize = 30;
    iDoc.fillColor = [1,1,0];
    infoText.property("ADBE Text Properties").property("ADBE Text Document").setValue(iDoc);
    infoText.position.setValueAtTime(45, [comp.width/2, comp.height + 100]);
    infoText.position.setValueAtTime(45.5, [comp.width/2, comp.height - 80]);
    infoText.opacity.setValueAtTime(45,0);
    infoText.opacity.setValueAtTime(45.5,100);

    alert("综艺特效骨架已创建：将你的原片替换占位层并使用Track Motion进行跟踪。\n提示：导入音效并在笑点处添加罐头笑声以增强效果。");
} catch (e) {
    alert("脚本执行出错：" + e.message);
}
app.endUndoGroup();
