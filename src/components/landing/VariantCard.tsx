"use client";

import { useState } from "react";

/* "Every size and colour, counted": sample product with colour and size picker (sample figures). */

type Colour = [name: string, hex: string, stock: number[]];
const PRODUCTS: Record<"shirt" | "pant", { title: string; price: string; sizes: string[]; colours: Colour[] }> = {
  shirt: {
    title: "Cotton T-shirt",
    price: "৳850",
    sizes: ["S", "M", "L", "XL"],
    colours: [
      ["Yellow", "#f6cf3d", [8, 12, 14, 3]],
      ["Blue", "#78aade", [6, 10, 9, 5]],
      ["Coral", "#e88070", [4, 0, 7, 2]],
      ["White", "#f3f3ef", [11, 15, 12, 6]],
    ],
  },
  pant: {
    title: "Formal Pant",
    price: "৳1,250",
    sizes: ["30", "32", "34", "36"],
    colours: [
      ["Navy", "#24406b", [5, 9, 8, 4]],
      ["Khaki", "#c2a878", [3, 7, 6, 0]],
      ["Grey", "#7c8794", [6, 8, 2, 3]],
      ["Black", "#2f3540", [10, 14, 11, 5]],
    ],
  },
};

const PHOTOS = [
  ["/landing/tshirt-yellow.jpg", "Yellow cotton T-shirt with a sailing boat print, on a wooden hanger"],
  ["/landing/tshirt-blue.jpg", "Blue cotton T-shirt with a sailing boat print, on a wooden hanger"],
  ["/landing/tshirt-coral.jpg", "Coral cotton T-shirt with a sailing boat print, on a wooden hanger"],
  ["/landing/tshirt-white.jpg", "White cotton T-shirt with a sailing boat print, on a wooden hanger"],
];

export function VariantCard() {
  const [product, setProduct] = useState<"shirt" | "pant">("shirt");
  const [colour, setColour] = useState(0);
  const [size, setSize] = useState(2);

  const p = PRODUCTS[product];
  const isShirt = product === "shirt";
  const [colourName, hex, stock] = p.colours[colour];
  const left = stock[size];

  const pickProduct = (next: "shirt" | "pant") => {
    setProduct(next);
    setColour(0);
    setSize(2);
  };

  return (
    <article className="vr rv" style={{ background: "#f1f5fa", color: "#14233a" }}>
      <div style={{ alignSelf: "center" }}>
        <h3>Every size and colour, counted</h3>
        <p style={{ maxWidth: "340px" }}>T-shirts, pants, shoes and more. Each variant keeps its own stock, price and barcode.</p>
        <div role="group" aria-label="Choose a product" style={{ display: "inline-flex", gap: "4px", marginTop: "24px", padding: "4px", borderRadius: "11px", background: "#fff", border: "1px solid #dfe6ef" }}>
          {(["shirt", "pant"] as const).map((k) => {
            const on = product === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => pickProduct(k)}
                style={{ minHeight: "44px", padding: "0 20px", border: "0", borderRadius: "8px", background: on ? "#14233a" : "#fff", color: on ? "#fff" : "#14233a", font: "inherit", fontWeight: "600", cursor: "pointer" }}
              >
                {k === "shirt" ? "T-shirt" : "Pant"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="v vc" style={{ boxShadow: "0 14px 32px rgba(12,28,52,.14)" }}>
        <div className="pic">
          {/* all photos stay loaded so switching colour is instant */}
          {PHOTOS.map(([src, alt], i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} className="ph" src={src} alt={alt} hidden={!isShirt || i !== colour} />
          ))}
          <div hidden={isShirt} style={{ display: "grid", placeItems: "center", height: "100%", padding: "22px" }}>
            <svg role="img" aria-label="Pant in the chosen colour" viewBox="0 0 200 200" style={{ width: "100%", maxWidth: "230px" }}>
              <path d="M60 14H140L156 188H112L100 78L88 188H44Z" fill={isShirt ? "#24406b" : hex} stroke="#14233a" strokeOpacity=".25" strokeWidth="1.500"></path>
              <path d="M100 14H140L156 188H112L100 78Z" fill="#0b1524" fillOpacity=".14"></path>
              <path d="M59 26H141L140 14H60Z" fill="#0b1524" fillOpacity=".22"></path>
              <path d="M100 26V62M66 28Q66 46 57 50M134 28Q134 46 143 50" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2"></path>
            </svg>
          </div>
        </div>

        <div style={{ padding: "22px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "2px 16px", fontSize: "21px", fontWeight: "700" }}>
            <span>{p.title}</span>
            <span>{p.price}</span>
          </div>
          <div style={{ margin: "14px 0 6px", color: "#546177" }}>
            Colour: <b style={{ color: "#14233a" }}>{colourName}</b>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {p.colours.map(([name, h], i) => (
              <button
                key={name}
                type="button"
                aria-label={name}
                aria-pressed={i === colour}
                onClick={() => setColour(i)}
                style={{ width: "44px", height: "44px", padding: "0", borderRadius: "50%", border: `3px solid ${i === colour ? "#3772b8" : "#fff"}`, background: "#fff", display: "grid", placeItems: "center", cursor: "pointer" }}
              >
                <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "1px solid #b9c6d6", background: h }}></span>
              </button>
            ))}
          </div>
          <div style={{ margin: "14px 0 8px", color: "#546177" }}>Size and stock</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "8px" }}>
            {p.sizes.map((s, i) => {
              const on = i === size;
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSize(i)}
                  style={{ minHeight: "62px", padding: "6px 4px", borderRadius: "10px", border: `2px solid ${on ? "#3772b8" : "#d5dde7"}`, background: on ? "#e6eff9" : "#fff", color: "#14233a", font: "inherit", lineHeight: "1.3", cursor: "pointer" }}
                >
                  <b style={{ display: "block", fontSize: "18px" }}>{s}</b>
                  <span style={{ fontSize: "14px", color: stock[i] ? "#546177" : "#b3243b" }}>{stock[i] ? `${stock[i]} left` : "Out"}</span>
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: "16px", fontWeight: "600", color: left ? "#0c6847" : "#b3243b" }}>
            {colourName}, {p.sizes[size]}
            {left ? `: ${left} in stock` : " is out of stock"}
          </div>
        </div>
      </div>
    </article>
  );
}
