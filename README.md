# stegolabs.com

Website of StegoLabs, the laboratory of Neuron4 for steganography and digital
watermarking. Static files, without a build step, published with GitHub Pages.

- `index.html`, `styles.css`, `reveal.js`: the page.
- `404.html`: page not found. `/stegoapp`, the old address of StegoApp, goes to
  https://stego.app/.
- `fonts/`: Archivo (SIL Open Font License, `OFL.txt`).

## Images

The picture of the first screen is a photograph,
[Polygraphiae, 1518](https://commons.wikimedia.org/w/index.php?curid=27096685),
by Daderot, CC0. The words "We work on hidden data" are hidden in it: inside the
letters, the last bit of the three channels is 0.

- `polygraphiae.png`: the photograph with the message, for download. It must
  stay a PNG: recompressing it destroys the text. If the message changes, this
  image and the ones shown on the page have to be made again.
- `polygraphiae.webp` and `polygraphiae-bits.png`: what the first screen shows,
  the photograph and its last bits (black where the three are 0). The `-small`
  ones are for phones.
- `logo-*`: logos of the tools, taken from their own pages. `social.jpg`: preview
  for social networks.

Local test: `python3 -m http.server 8830` and open http://127.0.0.1:8830/.
