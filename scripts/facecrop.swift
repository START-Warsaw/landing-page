// Crop member photos to the site's uniform portrait framing (macOS only).
// Usage: swift scripts/facecrop.swift <input-dir> <output-dir>  -> 800x1000 JPEGs, face ~30% of height
import Foundation
import Vision
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
let inDir = URL(fileURLWithPath: args[1]), outDir = URL(fileURLWithPath: args[2])
let faceFrac = 0.30   // face box height / frame height
let eyeY = 0.40       // face box centre from top
let outW = 800, outH = 1000
let minCropH = 460.0  // never crop tighter than this many source pixels, so small originals stay sharp
let files = try FileManager.default.contentsOfDirectory(atPath: inDir.path).sorted()
for name in files {
  let url = inDir.appendingPathComponent(name)
  guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
        let img = CGImageSourceCreateThumbnailAtIndex(src, 0, [
          kCGImageSourceCreateThumbnailFromImageAlways: true,
          kCGImageSourceCreateThumbnailWithTransform: true,
          kCGImageSourceThumbnailMaxPixelSize: 3000] as CFDictionary) else { print("\(name)\tLOADFAIL"); continue }
  let iw = Double(img.width), ih = Double(img.height)
  let req = VNDetectFaceRectanglesRequest()
  try VNImageRequestHandler(cgImage: img).perform([req])
  let faces = (req.results ?? []).sorted { $0.boundingBox.width * $0.boundingBox.height > $1.boundingBox.width * $1.boundingBox.height }
  var cropH: Double, cx: Double, cyTop: Double, note: String
  if let f = faces.first {
    let b = f.boundingBox
    let fh = b.height * ih
    cx = b.midX * iw
    cyTop = (1 - b.midY) * ih
    cropH = max(fh / faceFrac, min(minCropH, ih, iw * Double(outH) / Double(outW)))
    note = String(format: "faces=%d fh=%.0f", faces.count, fh)
  } else {
    cropH = ih; cx = iw / 2; cyTop = ih * 0.35; note = "NOFACE"
  }
  var cropW = cropH * Double(outW) / Double(outH)
  if cropW > iw { cropW = iw; cropH = cropW * Double(outH) / Double(outW) }
  if cropH > ih { cropH = ih; cropW = cropH * Double(outW) / Double(outH) }
  let x = min(max(cx - cropW / 2, 0), iw - cropW)
  let y = min(max(cyTop - eyeY * cropH, 0), ih - cropH)
  let rect = CGRect(x: x, y: y, width: cropW, height: cropH).integral
  guard let cropped = img.cropping(to: rect) else { print("\(name)\tCROPFAIL"); continue }
  let ctx = CGContext(data: nil, width: outW, height: outH, bitsPerComponent: 8, bytesPerRow: 0,
                      space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1)); ctx.fill(CGRect(x: 0, y: 0, width: outW, height: outH))
  ctx.interpolationQuality = .high
  ctx.draw(cropped, in: CGRect(x: 0, y: 0, width: outW, height: outH))
  let base = (name as NSString).deletingPathExtension + ".jpg"
  let dest = CGImageDestinationCreateWithURL(outDir.appendingPathComponent(base) as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(dest, ctx.makeImage()!, [kCGImageDestinationLossyCompressionQuality: 0.84] as CFDictionary)
  CGImageDestinationFinalize(dest)
  let achieved = faces.first.map { $0.boundingBox.height * ih / Double(rect.height) } ?? 0
  print(String(format: "%@\t%@\timg=%.0fx%.0f crop=%.0f face%%=%.2f", name, note, iw, ih, rect.height, achieved))
}
