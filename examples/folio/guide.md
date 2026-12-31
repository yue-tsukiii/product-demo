# Folio · Form Studies

虚构的 PDF 合并演示。三张印刷品、界面、指针、合并反馈和翻页均由代码生成。此例不处理实际 PDF 文件。

![Print series](sheet.jpg)

## 设计规则

- 三张 4:5 印刷品共享标题基线、编号栏、两条水平线、金属反射和页脚。图形由三条参数曲线生成，用深度图近似表面法线与反射。画面里的雕塑属于海报印刷内容。
- 01 Knot 使用 #233CFF，02 Loop 使用 #F1F1EB，03 Pulse 使用 #FF4E21。页签保留相同编号和颜色，深色边框标出当前页。深色工作区过渡到浅色阅读区。
- 1920 × 1080 画布左右留约 74 px。主标题紧排 Arial Bold，编号用 Arial，微型信息用 Consolas。三道平行斜线连接标志、封面和合并按钮。
- 0–1.62 秒，金属曲面的局部特写。1.62–3.26 秒，拉远建立三张印刷品的空间。3.26–5.06 秒，静止机位，4.8 秒点击。5.06–7.18 秒，三张图归拢，切换到阅读区。末段依次显示三页。声音留空。

## 复现

在可写的示例副本中使用 Python 3.10+，运行以下命令。默认使用 Windows 字体目录，其他系统可将 DEMO_FONTS 指向含 arialbd.ttf、arial.ttf、consola.ttf 的已授权字体目录。未附带字体。脚本会写入同名生成文件，使用新的输出文件名。

```sh
python -m pip install numpy pillow imageio-ffmpeg
python art.py
python board.py
python film.py
python film.py Folio.mp4
```

art.py 生成三张图和缩略图，board.py 输出视觉板，film.py 无参数生成分镜预览，传入文件名时编码视频。
