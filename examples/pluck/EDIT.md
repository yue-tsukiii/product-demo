# Pluck · Blue

本片是虚构的中文软件演示，使用此前的花卉素材和配乐。Windows 及 Python 3.12，依赖微软雅黑、Segoe UI Symbol、Times New Roman 和 Arial。解压后在目录中执行

    python -m pip install Pillow numpy imageio-ffmpeg
    python blueprint.py

生成 20 秒视频 Pluck-Blue.mp4 和中间文件，重复运行会覆盖同名文件。style.py 中 art 对应印刷、方图、竖版布局，camera 控制裁切跟拍，burst 与 bloomlayout 控制标题动画，feed 渲染移动端预览，film 控制运动模糊。blueprint.py 修改声音位置和编码。
