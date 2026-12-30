import os
import subprocess
from PIL import Image

PORTFOLIO_LABEL = "najiezzeldien.github.io/naji_portfolio  ·  pub.dev/packages/formio_kit"

HTML_TEMPLATE = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  * {{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }}
  html, body {{
    width: 1584px;
    height: 396px;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .canvas {{
    position: relative;
    width: 1584px;
    height: 396px;
    background:
      radial-gradient(920px 420px at 66% 32%, rgba(37, 99, 235, 0.24), transparent 72%),
      linear-gradient(135deg, #0b1528 0%, #112242 52%, #0c1830 100%);
    overflow: hidden;
  }}
  .grid-overlay {{
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(148, 163, 184, 0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(148, 163, 184, 0.055) 1px, transparent 1px);
    background-size: 48px 48px;
  }}
  .ring-outer {{
    position: absolute;
    right: -190px;
    top: -130px;
    width: 560px;
    height: 560px;
    border-radius: 50%;
    border: 1.5px solid rgba(147, 197, 253, 0.14);
  }}
  .ring-inner {{
    position: absolute;
    right: -110px;
    top: -50px;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    border: 1.5px solid rgba(147, 197, 253, 0.10);
  }}
  .content {{
    position: relative;
    z-index: 2;
    margin-left: 492px;
    padding-top: 52px;
    padding-right: 68px;
  }}
  .eyebrow-pill {{
    display: inline-flex;
    align-items: center;
    height: 36px;
    padding: 0 18px;
    border-radius: 999px;
    background: rgba(37, 99, 235, 0.22);
    border: 1px solid rgba(96, 165, 250, 0.38);
    color: #dbeafe;
    font-size: 13.5px;
    font-weight: 700;
    letter-spacing: 1.25px;
    text-transform: uppercase;
    margin-bottom: 18px;
  }}
  .headline {{
    color: #ffffff;
    font-size: 46px;
    font-weight: 800;
    letter-spacing: -0.6px;
    line-height: 1.12;
    margin-bottom: 10px;
  }}
  .subheadline {{
    color: #cbd5e1;
    font-size: 20px;
    font-weight: 500;
    letter-spacing: -0.1px;
    margin-bottom: 28px;
  }}
  .kpi-row {{
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    max-width: 972px;
  }}
  .kpi-card {{
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border-radius: 12px;
    background: rgba(15, 23, 42, 0.62);
    border: 1px solid rgba(148, 163, 184, 0.18);
    box-shadow: 0 6px 20px rgba(2, 6, 23, 0.28);
  }}
  .kpi-card.highlight {{
    border-color: rgba(52, 211, 153, 0.38);
    background: rgba(15, 29, 48, 0.76);
  }}
  .kpi-bar {{
    width: 3.5px;
    height: 40px;
    border-radius: 4px;
    background: #3b82f6;
    flex-shrink: 0;
  }}
  .kpi-card.highlight .kpi-bar {{
    background: #34d399;
  }}
  .kpi-num {{
    color: #60a5fa;
    font-size: 24px;
    font-weight: 800;
    line-height: 1.1;
    margin-bottom: 3px;
  }}
  .kpi-card.highlight .kpi-num {{
    color: #6ee7b7;
  }}
  .kpi-label {{
    color: #e2e8f0;
    font-size: 13.5px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
  }}
  .domain-watermark {{
    position: absolute;
    right: 36px;
    bottom: 18px;
    z-index: 3;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 13.5px;
    font-weight: 500;
    color: #94a3b8;
    letter-spacing: 0.2px;
  }}
</style>
</head>
<body>
  <div class="canvas">
    <div class="grid-overlay"></div>
    <div class="ring-outer"></div>
    <div class="ring-inner"></div>

    <div class="content">
      <div class="eyebrow-pill">FLUTTER &nbsp;·&nbsp; DART &nbsp;·&nbsp; OPEN-SOURCE SDK &nbsp;·&nbsp; iOS &amp; ANDROID</div>
      <h1 class="headline">Senior Mobile Applications Engineer</h1>
      <p class="subheadline">Clean Architecture &nbsp;·&nbsp; Riverpod &amp; Bloc &nbsp;·&nbsp; FinTech, Enterprise &amp; AI Apps</p>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-bar"></div>
          <div>
            <div class="kpi-num">10</div>
            <div class="kpi-label">Published Apps</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-bar"></div>
          <div>
            <div class="kpi-num">102K+</div>
            <div class="kpi-label">Store Downloads</div>
          </div>
        </div>
        <div class="kpi-card highlight">
          <div class="kpi-bar"></div>
          <div>
            <div class="kpi-num">160/160</div>
            <div class="kpi-label">pub.dev SDK (formio_kit)</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-bar"></div>
          <div>
            <div class="kpi-num">5+ Yrs</div>
            <div class="kpi-label">Production Delivery</div>
          </div>
        </div>
      </div>
    </div>

    <div class="domain-watermark">{PORTFOLIO_LABEL}</div>
  </div>
</body>
</html>
"""


def main():
    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    html_file = os.path.join(repo_root, "banner_render.html")
    raw_png = os.path.join(repo_root, "banner_raw.png")
    out_png = os.path.join(repo_root, "assets", "Naji_LinkedIn_Banner.png")

    with open(html_file, "w", encoding="utf-8") as f:
        f.write(HTML_TEMPLATE)

    chrome_path = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    subprocess.run(
        [
            chrome_path,
            "--headless=new",
            "--disable-gpu",
            "--hide-scrollbars",
            "--force-device-scale-factor=2",
            "--window-size=1584,520",
            f"--screenshot={raw_png}",
            f"file://{html_file}",
        ],
        check=True,
    )

    if os.path.exists(html_file):
        os.remove(html_file)

    # Downsample 2x supersampled top 3168x792 crop to razor-sharp 1584x396
    with Image.open(raw_png) as img:
        cropped = img.crop((0, 0, 3168, 792))
        final = cropped.resize((1584, 396), Image.Resampling.LANCZOS)
        final.save(out_png, format="PNG", optimize=True)

    if os.path.exists(raw_png):
        os.remove(raw_png)

    print(f"Generated crisp 1584x396 LinkedIn banner: {out_png}")


if __name__ == "__main__":
    main()
