import { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase.js";

// ─── DATOS BASE ──────────────────────────────────────────────────────────────
const EMPRESA = {
  dir: "Av. División del Norte 3410, Col. Xotepingo, C.P. 04610, Del. Coyoacán, CDMX",
  tel: "(55) 8676-8629",
  firmante: "Iván Arturo Castresana",
  cargo: "Gerencia",
  razon: "Aurea Química Mexicana S.A de C.V",
};

const ACTIVIDADES_BASE = [
  "Retiro de producto de su corrugado de origen.",
  "Separación e identificación de producto dañado.",
  "Codificado en empaque secundario con datos variables.",
  "Colocación de estuches codificados en su caja colectiva.",
  "Entarimado de acuerdo a las especificaciones del cliente.",
  "Emplayado e identificación de tarima.",
  "Llenado de documentación.",
  "Destrucción de material de desecho o devolución al cliente.",
];

const CATALOGO_BASE = {
  "Sanofi Aventis de México": { contacto: "Compras", productos: [
    { desc: "ADEORGYL 5 AMP SOL ING 3ML CHA C/12 DPK EMP", precios: [4.49, 3.65], unidad: "pza" },
    { desc: "ADEROGYL 5 AMP SOL ING 3ML 3PK", precios: [4.45], unidad: "pza" },
    { desc: "BUSCAPINA COMPOSIT 3 AMP 5ML", precios: [2.15], unidad: "pza" },
    { desc: "CLEXANE 80MG C/2 JERINGAS", precios: [3.17, 11.25, 10.50], unidad: "pza" },
    { desc: "COMPLETE 100 TABS + 30 TABS MELI", precios: [4.41], unidad: "pza" },
    { desc: "COMPLETE 100 TABS DPK AMAZON", precios: [4.41], unidad: "pza" },
    { desc: "ENTEROGERMINA 20 AMP 2B UFC/5ML CHAROLA", precios: [3.10], unidad: "pza" },
    { desc: "ENTEROGERMINA 4 BILLONES AMP C/10 DPK", precios: [4.45, 3.48, 3.10], unidad: "pza" },
    { desc: "GELICART ACTION PVO 30 SOB 20G BOV DPK", precios: [7.93], unidad: "pza" },
    { desc: "GELICART ACTION PVO 30 SOB 20G BOV 3PK", precios: [9.66], unidad: "pza" },
    { desc: "HISTIACIL FAM JBE 140ML AD DPK CHAROLA", precios: [3.10], unidad: "pza" },
    { desc: "HISTIACIL GR3 18 PAST 20MG LIMON", precios: [0.74], unidad: "pza" },
    { desc: "NEOMELUBRINA 10 TABS 500MG DPK", precios: [3.84], unidad: "pza" },
    { desc: "PULMONAROM 2 AMP 3ML M.M", precios: [2.35], unidad: "pza" },
    { desc: "SINUBERASE 20 AMPS SUSP 4 BILL UFC DPK CHA", precios: [4.49, 3.10], unidad: "pza" },
    { desc: "CHAROLA ADEROGYL DPK", precios: [49.72, 35.50], unidad: "pza" },
    { desc: "CHAROLA ENTEROGERMINA 2B MX418080", precios: [49.72, 36.10], unidad: "pza" },
    { desc: "CHAROLA SINUBERASE 20 AMP MX418079", precios: [49.72, 36.10], unidad: "pza" },
    { desc: "ESTUCHE ADEROGYL MX411588", precios: [2.46], unidad: "pza" },
    { desc: "STICKER NEOMELUBRINA", precios: [0.78], unidad: "pza" },
  ]},
  "Mexar Pharma": { contacto: "Andrés Cervantes", productos: [
    { desc: "GEL OFTALMICO DEXPANTENOL 5% HYPERLUB", precios: [1.09], unidad: "pza" },
    { desc: "PRODUCCIÓN DE ESTUCHE E INSTRUCTIVO HYPERLUB 5", precios: [1.09], unidad: "pza" },
    { desc: "ARGLIPTIN-D 50MG/850MG TAB", precios: [2.35], unidad: "pza" },
    { desc: "BITAM 14 TABS", precios: [1.85], unidad: "pza" },
    { desc: "CAJILLA BINSTAN", precios: [6.80], unidad: "cajilla" },
    { desc: "CAJILLA FOLCAPELLI ROSE", precios: [5.90], unidad: "cajilla" },
    { desc: "DACROLEM", precios: [2.25], unidad: "pza" },
    { desc: "ESTUCHE ARGLIPTIN 28 TABS", precios: [2.15, 2.35, 2.30, 2.80], unidad: "pza" },
    { desc: "ESTUCHE KAMEDIX 25S", precios: [4.10], unidad: "pza" },
    { desc: "ESTUCHE KAMEDIX 5 PZAS", precios: [3.02], unidad: "pza" },
    { desc: "HYALUFRESH LIGHT VISSION ESTUCHE", precios: [2.15], unidad: "pza" },
    { desc: "INSTRUCTIVO ARGLIPTIN", precios: [0.28], unidad: "pza" },
    { desc: "KAMEDIX 200MG/2ML C/25 FRASCOS", precios: [1.45], unidad: "pza" },
    { desc: "KAMEDIX 200MG/2ML C/5 FRASCOS", precios: [1.94], unidad: "pza" },
    { desc: "SITAGLIPTINA/METFORMINA 100MG/56 TABS", precios: [0.65], unidad: "pza" },
  ]},
  "Cáritas Pharma": { contacto: "Compras", productos: [
    { desc: "MEXIPAR 100 (1X1) INJECTABLE SOL", precios: [1.10, 1.89], unidad: "pza" },
    { desc: "MEXIPAR 100ML (1X4) INJECTABLE SOL", precios: [4.40, 0.44], unidad: "pza" },
    { desc: "PLASCORD TACROLIMUS CÁPSULA 1MG", precios: [0.44, 1.82, 2.65], unidad: "pza" },
    { desc: "PLASCORD TACROLIMUS CÁPSULA 5MG", precios: [0.44, 1.82], unidad: "pza" },
    { desc: "ESTUCHES PLASCORD 1MG 50 TABS", precios: [2.70], unidad: "pza" },
    { desc: "MMF-CORD MICOFENOLATO DE MOFETILO 500MG", precios: [0.44], unidad: "pza" },
    { desc: "UMECEB CAP 100MG CELECOXIB", precios: [1.29], unidad: "pza" },
  ]},
  "Carnot": { contacto: "Compras", productos: [
    { desc: "BROXOL AIR PEDIATRICO 60ML O.O", precios: [1.65], unidad: "pza" },
    { desc: "CUTERAL WASH GEL LIMPIADOR FACIAL DPK", precios: [5.25], unidad: "pza" },
    { desc: "DOSTEIN SUSPENSIÓN 90ML", precios: [8.49], unidad: "pza" },
    { desc: "MINERAL SAFE FLUIDO FPS 50 + CM 50ML", precios: [2.85], unidad: "pza" },
    { desc: "PERIPLUM GEL 30G TWO PACK", precios: [5.25, 6.93], unidad: "pza" },
    { desc: "TWO PACK AMINOTER-D CAPS", precios: [5.25], unidad: "pza" },
    { desc: "CUTERAL 30 TABLETAS TWO PACK", precios: [6.93], unidad: "pza" },
  ]},
  "B. Braun México": { contacto: "Compras", productos: [
    { desc: "ACONDICIONAMIENTO DE FILTROS CHINOS", precios: [1.25], unidad: "pza" },
    { desc: "DIALIZADOR WEGO 1.6", precios: [1.25], unidad: "pza" },
    { desc: "MAQUILA DE PRONTOSAN", precios: [1.87], unidad: "pza" },
    { desc: "NOBLAK PARACETAMOL IV 100ML CAJA 1 UN", precios: [1.87], unidad: "pza" },
    { desc: "NOBLAK PARACETAMOL IV 100ML CAJA 4 UN", precios: [3.53, 5.69], unidad: "pza" },
    { desc: "PRONTOSAN SOLUCIÓN ENVASE CON 350ML", precios: [1.87], unidad: "pza" },
    { desc: "REVISIÓN DE NOBLAK 50ML", precios: [1.22], unidad: "pza" },
    { desc: "SERVICIO DE CAMBIO DE CORRUGADO/LIMPIEZA", precios: [23.00], unidad: "pza" },
  ]},
  "Armstrong": { contacto: "Compras", productos: [
    { desc: "SERVICIO DE LOGÍSTICA Y OPERACIONES MENSUAL", precios: [48000, 40000], unidad: "servicio" },
    { desc: "COMPLEMENTO LOGÍSTICA MENSUAL", precios: [1000], unidad: "servicio" },
  ]},
  "Accord": { contacto: "Compras", productos: [
    { desc: "CAJA ACCOGEM 1G INJECTION-1X1V (E1)", precios: [3.80], unidad: "pza" },
    { desc: "CAJA CAVEP 100mg/5ml 10 frascos", precios: [3.80], unidad: "pza" },
    { desc: "CAJA HT-BLOC 8mg/12.5mg 28T", precios: [3.80, 3.50], unidad: "pza" },
    { desc: "RE-ACONDICIONADO, ACCOCIT 50ML", precios: [3.50], unidad: "pza" },
  ]},
  "Biointelligentia S.A. de C.V.": { contacto: "Compras", productos: [
    { desc: "FOLTCAPELLI ROSE 7% LOCIÓN CAPILAR", precios: [3.24], unidad: "pza" },
    { desc: "FOLTORA GOLD 11% LOCIÓN CAPILAR", precios: [3.24], unidad: "pza" },
    { desc: "LICANTROPUS BALSAMO", precios: [3.48, 2.80], unidad: "pza" },
    { desc: "MOVUC 40MG CAPSULAS", precios: [3.20], unidad: "pza" },
  ]},
  "Sun Pharma": { contacto: "Compras", productos: [
    { desc: "DEVIXDOL 60MG C/28 CAPS", precios: [2.48], unidad: "pza" },
    { desc: "LANGINYL OD 16MG C/7", precios: [2.48], unidad: "pza" },
    { desc: "LEVIPIL LEVETIRACETAM 500MG C/30 TABS", precios: [2.48], unidad: "pza" },
    { desc: "ZAPEX 30MG C/30 TAB", precios: [2.48], unidad: "pza" },
  ]},
  "Laboratorios Silanes": { contacto: "Compras", productos: [
    { desc: "SENTAX 1000MG/10ML SOL CJA 2 SOBRES MM", precios: [1.95], unidad: "pza" },
    { desc: "VELIAN 25MG/10ML CJA 25 SOB 10ML SOL NMM", precios: [1.95], unidad: "pza" },
  ]},
  "Andromaco": { contacto: "Compras", productos: [
    { desc: "PASTA DE LASSAR TUBO C/60 (PAQ.4)", precios: [3.79], unidad: "pza" },
  ]},
  "Opella": { contacto: "Compras", productos: [
    { desc: "CHAROLA COMPLETE 100+100 CAPS", precios: [69.00], unidad: "charola" },
    { desc: "CAJILLA COMPLETE 100+100", precios: [3.20], unidad: "cajilla" },
    { desc: "MAQUILA DUOPACK 100+100 Caja 2PK", precios: [2.60], unidad: "pza" },
    { desc: "MAQUILA DUOPACK 200+200 Caja 2PK", precios: [2.60], unidad: "pza" },
  ]},
};

const fmt = (n) => Number(n).toLocaleString("es-MX", { style: "currency", currency: "MXN" });
const todayStr = () => new Date().toLocaleDateString("es-MX", { day: "2-digit", month: "long", year: "numeric" });
const uid = () => Math.random().toString(36).slice(2, 9);

const C = {
  navy: "#0f2d6b", blue: "#1e40af", mid: "#2563eb", light: "#3b82f6",
  sky: "#bfdbfe", pale: "#eff6ff", white: "#ffffff", slate: "#64748b",
  dark: "#0f172a", border: "#dbeafe", success: "#16a34a",
  warn: "#d97706", danger: "#dc2626", muted: "#94a3b8",
};

const sty = {
  card: { background: C.white, borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 12px rgba(15,45,107,.08)", border: `1px solid ${C.border}`, marginBottom: 16 },
  label: { fontSize: 11, fontWeight: 700, color: C.slate, marginBottom: 5, display: "block", textTransform: "uppercase", letterSpacing: 0.8 },
  input: { width: "100%", padding: "10px 13px", borderRadius: 8, border: `1.5px solid ${C.border}`, fontFamily: "inherit", fontSize: 14, outline: "none", background: C.pale, color: C.dark, boxSizing: "border-box" },
  btn: (v = "primary") => ({
    padding: "10px 22px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 13,
    fontFamily: "inherit", transition: "all .18s",
    background: v === "primary" ? C.blue : v === "ghost" ? "transparent" : v === "outline" ? "transparent" : C.pale,
    color: v === "primary" ? C.white : v === "ghost" ? C.slate : v === "outline" ? C.blue : C.dark,
    border: v === "outline" ? `2px solid ${C.blue}` : v === "ghost" ? `1px solid ${C.border}` : "none",
  }),
};

const NAV_ITEMS = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  { id: "cotizador", icon: "📋", label: "Cotizador" },
  { id: "cotizaciones", icon: "📁", label: "Mis Cotizaciones" },
  { id: "facturas", icon: "🧾", label: "Control de Facturas" },
];

// ── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ cotizaciones, facturas }) {
  const cobrado = facturas.filter(f => f.estatus === "Pagado").reduce((s, f) => s + Number(f.total || 0), 0);
  const porCobrar = facturas.filter(f => f.estatus === "Pendiente").reduce((s, f) => s + Number(f.total || 0), 0);
  const pendPago = facturas.filter(f => f.estatus === "Pendiente").length;
  const clientes = [...new Set([...cotizaciones.map(c => c.cliente), ...facturas.map(f => f.cliente)])].length;

  const kpis = [
    { label: "Cotizaciones", value: cotizaciones.length, color: C.blue, icon: "📋" },
    { label: "Facturas registradas", value: facturas.length, color: C.navy, icon: "🧾" },
    { label: "Pendientes de pago", value: pendPago, color: C.warn, icon: "⏳" },
    { label: "Total cobrado", value: fmt(cobrado), color: C.success, icon: "✅" },
    { label: "Por cobrar", value: fmt(porCobrar), color: C.danger, icon: "💰" },
    { label: "Clientes activos", value: clientes, color: C.mid, icon: "🏢" },
  ];

  const byCliente = {};
  facturas.forEach(f => {
    if (!byCliente[f.cliente]) byCliente[f.cliente] = { total: 0, pend: 0 };
    byCliente[f.cliente].total += Number(f.total || 0);
    if (f.estatus === "Pendiente") byCliente[f.cliente].pend += Number(f.total || 0);
  });

  return (
    <div>
      <h2 style={{ color: C.navy, marginBottom: 20, fontSize: 22, fontWeight: 800 }}>Panel de Control</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14, marginBottom: 24 }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background: C.white, borderRadius: 12, padding: "18px 16px", border: `1.5px solid ${C.border}`, boxShadow: "0 2px 8px rgba(15,45,107,.06)" }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{k.icon}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: k.color }}>{k.value}</div>
            <div style={{ fontSize: 11, color: C.slate, marginTop: 2, lineHeight: 1.4 }}>{k.label}</div>
          </div>
        ))}
      </div>
      {Object.keys(byCliente).length > 0 && (
        <div style={sty.card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.navy, marginBottom: 14 }}>💼 Resumen por Cliente</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ background: C.pale }}>
              <th style={{ padding: "8px 12px", textAlign: "left", color: C.navy }}>Cliente</th>
              <th style={{ padding: "8px 12px", textAlign: "right", color: C.navy }}>Facturado</th>
              <th style={{ padding: "8px 12px", textAlign: "right", color: C.navy }}>Por cobrar</th>
            </tr></thead>
            <tbody>
              {Object.entries(byCliente).sort((a, b) => b[1].total - a[1].total).map(([cl, d]) => (
                <tr key={cl} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: "8px 12px", fontWeight: 600 }}>{cl}</td>
                  <td style={{ padding: "8px 12px", textAlign: "right", color: C.blue, fontWeight: 700 }}>{fmt(d.total)}</td>
                  <td style={{ padding: "8px 12px", textAlign: "right", color: d.pend > 0 ? C.danger : C.success, fontWeight: 600 }}>{fmt(d.pend)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {cotizaciones.length === 0 && facturas.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 20px", color: C.muted }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🚀</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: C.slate }}>¡Bienvenido a la plataforma Aurea!</div>
          <div style={{ fontSize: 13, marginTop: 6 }}>Genera tu primera cotización o registra una factura para ver los indicadores.</div>
        </div>
      )}
    </div>
  );
}

// ── COTIZACION PREVIEW ────────────────────────────────────────────────────────
function CotizacionPreview({ data, onBack, onNueva }) {
  const previewRef = useRef(null);
  const { cliente, contacto, descripcion, actividades, productos, notas } = data;
  const actActivas = (actividades || []).filter(a => a.activa);

  const handlePrint = () => {
    const w = window.open("", "_blank");
    w.document.write(`<!DOCTYPE html><html><head><title>Cotización ${cliente}</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:Georgia,serif; font-size:11.5pt; color:#111; padding:18mm 16mm; }
  .hdr { display:flex; justify-content:space-between; border-bottom:2.5pt solid #1e40af; padding-bottom:10pt; margin-bottom:12pt; }
  .logo { font-size:18pt; font-weight:700; color:#1e3a8a; }
  .sub { font-size:8pt; color:#3b82f6; letter-spacing:2px; margin-top:2pt; }
  .addr { font-size:8.5pt; color:#475569; text-align:right; line-height:1.5; }
  .title { text-align:center; font-size:13pt; font-weight:700; letter-spacing:2pt; color:#0f2d6b; margin:10pt 0; }
  table { width:100%; border-collapse:collapse; margin-bottom:10pt; }
  th { background:#eff6ff; padding:5pt 7pt; text-align:left; font-size:9.5pt; color:#0f2d6b; }
  td { padding:4pt 7pt; font-size:10.5pt; border-bottom:0.5pt solid #dbeafe; }
  .sec { font-weight:700; font-size:9.5pt; text-transform:uppercase; letter-spacing:1pt; color:#0f2d6b; margin:10pt 0 5pt; border-bottom:1pt solid #bfdbfe; padding-bottom:3pt; }
  .mk { font-weight:600; width:35%; color:#374151; }
  .pr { font-weight:700; color:#1e40af; text-align:right; }
  .nota { font-size:9pt; color:#64748b; }
  ul { padding-left:14pt; font-size:9.5pt; color:#374151; }
  li { margin-bottom:2pt; }
  .firma { display:flex; justify-content:space-between; border-top:1pt solid #bfdbfe; padding-top:10pt; margin-top:14pt; font-size:10pt; }
  @page { size:Letter; margin:0; }
  @media print { body { padding:18mm 16mm; } }
</style></head><body>
  <div class="hdr"><div><div class="logo">AUREA QUÍMICA</div><div class="sub">TECNOLOGÍA PARA EL EMPAQUE FARMACÉUTICO</div></div><div class="addr"><div>${EMPRESA.dir}</div><div>Tel: ${EMPRESA.tel}</div></div></div>
  <div class="title">COTIZACIÓN DE SERVICIOS DE MAQUILA</div>
  <table><tbody>
    <tr><td class="mk">Fecha de emisión:</td><td>${todayStr()}</td></tr>
    <tr><td class="mk">Vigencia:</td><td>31 de diciembre de 2026</td></tr>
    <tr><td class="mk">Cliente:</td><td>${cliente || "—"}</td></tr>
    <tr><td class="mk">Atención:</td><td>${contacto || "—"}</td></tr>
    <tr><td class="mk">Tiempo de entrega:</td><td>Se especificará al 1er día hábil después de recibidos los insumos.</td></tr>
  </tbody></table>
  ${descripcion ? `<div class="sec">Descripción del Servicio</div><table><tbody><tr><td class="mk">Descripción:</td><td>${descripcion}</td></tr></tbody></table>` : ""}
  ${actActivas.length > 0 ? `<div class="sec">Actividades de Maquila</div><table><thead><tr><th style="width:28pt">#</th><th>Actividad</th></tr></thead><tbody>${actActivas.map((a, i) => `<tr><td style="font-weight:700;color:#1e40af">${i + 1}</td><td>${a.texto}</td></tr>`).join("")}</tbody></table>` : ""}
  ${productos.length > 0 ? `<div class="sec">Precios de Maquila</div><table><thead><tr><th>Concepto / Producto</th><th style="text-align:center">Unidad</th><th style="text-align:right">Precio s/IVA</th></tr></thead><tbody>${productos.map(p => `<tr><td>${p.desc}</td><td style="text-align:center">x ${p.unidad || "pza"}</td><td class="pr">${Number(p.precio).toLocaleString("es-MX", { style:"currency", currency:"MXN" })}</td></tr>`).join("")}</tbody></table><p class="nota">* Precios más IVA (16%). Materiales proporcionados por el cliente salvo indicación contraria.</p>` : ""}
  <div class="sec">Notas y Condiciones</div>
  <ul>
    <li>Precios más impuestos al valor agregado (IVA 16%).</li>
    <li>Todos los materiales serán proporcionados por el cliente, salvo indicación contraria.</li>
    <li>El transporte será responsabilidad del cliente.</li>
    <li>El producto se acondicionará bajo sus especificaciones y procedimiento.</li>
    <li>Deseable envío de espécimen o muestra previa al inicio del proceso.</li>
    ${notas ? `<li>${notas}</li>` : ""}
  </ul>
  <div class="firma">
    <div style="font-style:italic;max-width:55%;font-size:9.5pt;color:#475569">Esperando poder brindarle el servicio de calidad y compromiso que usted requiere, quedo a sus órdenes.</div>
    <div style="text-align:right"><div style="font-weight:700">${EMPRESA.firmante}</div><div style="color:#475569">${EMPRESA.cargo}</div><div style="color:#1e40af;font-weight:600">${EMPRESA.razon}</div></div>
  </div>
</body></html>`);
    w.document.close();
    setTimeout(() => w.print(), 400);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <button style={sty.btn("ghost")} onClick={onBack}>← Editar</button>
        <button style={{ ...sty.btn(), background: C.navy }} onClick={handlePrint}>📄 Descargar PDF</button>
        <button style={sty.btn("outline")} onClick={onNueva}>+ Nueva cotización</button>
      </div>
      <div ref={previewRef} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "28px 32px", fontFamily: "Georgia, serif", fontSize: 13, color: "#1a1a1a", lineHeight: 1.7 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: `2.5px solid ${C.blue}`, paddingBottom: 14, marginBottom: 16 }}>
          <div><div style={{ fontSize: 20, fontWeight: 700, color: C.navy, letterSpacing: 1 }}>AUREA QUÍMICA</div><div style={{ fontSize: 9, color: C.light, letterSpacing: 2, marginTop: 2 }}>TECNOLOGÍA PARA EL EMPAQUE FARMACÉUTICO</div></div>
          <div style={{ textAlign: "right", fontSize: 10, color: C.slate }}><div>{EMPRESA.dir}</div><div>Tel: {EMPRESA.tel}</div></div>
        </div>
        <div style={{ textAlign: "center", fontWeight: 700, fontSize: 14, letterSpacing: 2, color: C.navy, marginBottom: 16 }}>COTIZACIÓN DE SERVICIOS DE MAQUILA</div>
        <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 14, fontSize: 12 }}>
          <tbody>
            {[["Fecha de emisión:", todayStr()], ["Vigencia:", "31 de diciembre de 2026"], ["Cliente:", cliente || "—"], ["Atención:", contacto || "—"], ["Tiempo de entrega:", "Se especificará al 1er día hábil después de recibidos los insumos."]].map(([k, v]) => (
              <tr key={k}><td style={{ fontWeight: 600, padding: "3px 8px", width: "35%", color: "#374151" }}>{k}</td><td style={{ padding: "3px 8px" }}>{v}</td></tr>
            ))}
          </tbody>
        </table>
        {descripcion && <><div style={{ fontWeight: 700, color: C.navy, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, borderBottom: `1px solid ${C.sky}`, paddingBottom: 3 }}>Descripción del Servicio</div><div style={{ marginBottom: 14, fontSize: 12 }}><strong>Descripción:</strong> {descripcion}</div></>}
        {actActivas.length > 0 && <><div style={{ fontWeight: 700, color: C.navy, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, borderBottom: `1px solid ${C.sky}`, paddingBottom: 3 }}>Actividades de Maquila</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 14 }}><thead><tr style={{ background: C.pale }}><th style={{ padding: "4px 8px", textAlign: "left", fontSize: 11, width: 30 }}>#</th><th style={{ padding: "4px 8px", textAlign: "left", fontSize: 11 }}>Actividad</th></tr></thead>
          <tbody>{actActivas.map((a, i) => <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}><td style={{ padding: "4px 8px", fontWeight: 700, color: C.blue }}>{i + 1}</td><td style={{ padding: "4px 8px", fontSize: 12 }}>{a.texto}</td></tr>)}</tbody></table></>}
        {productos.length > 0 && <><div style={{ fontWeight: 700, color: C.navy, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, borderBottom: `1px solid ${C.sky}`, paddingBottom: 3 }}>Precios de Maquila</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 8 }}><thead><tr style={{ background: C.pale }}><th style={{ padding: "5px 8px", textAlign: "left", fontSize: 11 }}>Concepto / Producto</th><th style={{ padding: "5px 8px", textAlign: "center", fontSize: 11 }}>Unidad</th><th style={{ padding: "5px 8px", textAlign: "right", fontSize: 11 }}>Precio s/IVA</th></tr></thead>
          <tbody>{productos.map((p, i) => <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}><td style={{ padding: "5px 8px", fontSize: 12 }}>{p.desc}</td><td style={{ padding: "5px 8px", textAlign: "center", fontSize: 12 }}>x {p.unidad || "pza"}</td><td style={{ padding: "5px 8px", textAlign: "right", fontWeight: 700, color: C.blue, fontSize: 12 }}>{fmt(p.precio)}</td></tr>)}</tbody></table>
          <div style={{ fontSize: 10, color: C.slate, marginBottom: 14 }}>* Precios más IVA (16%).</div></>}
        <div style={{ fontWeight: 700, color: C.navy, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, borderBottom: `1px solid ${C.sky}`, paddingBottom: 3 }}>Notas y Condiciones</div>
        <ul style={{ margin: "0 0 16px 18px", fontSize: 11, color: "#374151" }}>
          {["Precios más IVA (16%).", "Materiales proporcionados por el cliente, salvo indicación contraria.", "El transporte será responsabilidad del cliente.", "El producto se acondicionará bajo sus especificaciones.", "Deseable envío de espécimen o muestra previa."].map(n => <li key={n}>{n}</li>)}
          {notas && <li>{notas}</li>}
        </ul>
        <div style={{ borderTop: `1px solid ${C.sky}`, paddingTop: 14, display: "flex", justifyContent: "space-between", fontSize: 11 }}>
          <div style={{ color: C.slate, fontStyle: "italic", maxWidth: "55%" }}>Esperando poder brindarle el servicio de calidad y compromiso que usted requiere, quedo a sus órdenes.</div>
          <div style={{ textAlign: "right" }}><div style={{ fontWeight: 700, fontSize: 12 }}>{EMPRESA.firmante}</div><div style={{ color: C.slate }}>{EMPRESA.cargo}</div><div style={{ color: C.blue, fontWeight: 600 }}>{EMPRESA.razon}</div></div>
        </div>
      </div>
    </div>
  );
}

// ── COTIZADOR ────────────────────────────────────────────────────────────────
function Cotizador({ onSave, templates, actExtrasDB }) {
  const [step, setStep] = useState(1);
  const [clienteNombre, setClienteNombre] = useState("");
  const [clienteCustom, setClienteCustom] = useState("");
  const [contacto, setContacto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [selProductos, setSelProductos] = useState([]);
  const [prodManualDesc, setProdManualDesc] = useState("");
  const [prodManualPrecio, setProdManualPrecio] = useState("");
  const [prodManualUnidad, setProdManualUnidad] = useState("pza");
  const [preciosElegidos, setPreciosElegidos] = useState({});
  const [actividades, setActividades] = useState(ACTIVIDADES_BASE.map(t => ({ texto: t, activa: true })));
  const [actividadNueva, setActividadNueva] = useState("");
  const [notas, setNotas] = useState("");

  const clienteFinal = clienteNombre === "__nuevo__" ? clienteCustom : clienteNombre;
  const catData = CATALOGO_BASE[clienteFinal];

  const todasActividades = [
    ...actividades,
    ...actExtrasDB.filter(ae => !actividades.find(a => a.texto === ae)).map(ae => ({ texto: ae, activa: false })),
  ];

  const applyTemplate = (t) => {
    setClienteNombre(t.cliente);
    setContacto(t.contacto || "");
    setDescripcion(t.descripcion || "");
    setSelProductos(t.productos || []);
    setActividades(t.actividades || ACTIVIDADES_BASE.map(tx => ({ texto: tx, activa: true })));
    setNotas(t.notas || "");
    setStep(1);
  };

  const toggleProducto = (prod) => {
    const exists = selProductos.find(p => p.desc === prod.desc);
    if (exists) { setSelProductos(prev => prev.filter(p => p.desc !== prod.desc)); }
    else {
      const idx = preciosElegidos[prod.desc] ?? 0;
      setSelProductos(prev => [...prev, { desc: prod.desc, precio: prod.precios[idx], unidad: prod.unidad }]);
    }
  };

  const setPrecioElegido = (desc, idx, precios, unidad) => {
    setPreciosElegidos(prev => ({ ...prev, [desc]: idx }));
    setSelProductos(prev => prev.map(p => p.desc === desc ? { ...p, precio: precios[idx] } : p));
  };

  const addManual = () => {
    if (!prodManualDesc.trim() || !prodManualPrecio) return;
    setSelProductos(prev => [...prev, { desc: prodManualDesc.trim(), precio: Number(prodManualPrecio), unidad: prodManualUnidad }]);
    setProdManualDesc(""); setProdManualPrecio("");
  };

  const toggleActividad = (i) => setActividades(prev => prev.map((a, idx) => idx === i ? { ...a, activa: !a.activa } : a));

  const addActividad = async () => {
    if (!actividadNueva.trim()) return;
    setActividades(prev => [...prev, { texto: actividadNueva.trim(), activa: true }]);
    await supabase.from("actividades_extra").upsert({ texto: actividadNueva.trim() });
    setActividadNueva("");
  };

  const guardarCotizacion = async (asTemplate = false) => {
    const cot = {
      id: uid(), fecha: todayStr(), cliente: clienteFinal, contacto, descripcion,
      productos: selProductos,
      actividades: todasActividades.filter(a => a.activa),
      notas, es_template: asTemplate,
    };
    await onSave(cot, asTemplate);
    if (!asTemplate) setStep(4);
    else alert("✅ Guardado como plantilla.");
  };

  const steps = ["Cliente", "Productos", "Proceso", "Vista previa"];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <h2 style={{ color: C.navy, fontSize: 22, fontWeight: 800, margin: 0 }}>Nueva Cotización</h2>
        {templates.length > 0 && (
          <select style={{ ...sty.input, width: "auto", padding: "6px 10px" }} onChange={e => { const t = templates.find(x => x.id === e.target.value); if (t) applyTemplate(t); }}>
            <option value="">💾 Desde plantilla...</option>
            {templates.map(t => <option key={t.id} value={t.id}>{t.cliente} · {(t.descripcion || "").slice(0, 30)}</option>)}
          </select>
        )}
      </div>

      {/* Steps */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 20, overflowX: "auto" }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, background: step > i+1 ? C.success : step === i+1 ? C.blue : C.pale, color: step > i+1 || step === i+1 ? C.white : C.muted, boxShadow: step === i+1 ? `0 0 0 4px ${C.sky}` : "none" }}>{step > i+1 ? "✓" : i+1}</div>
              <span style={{ fontSize: 11, color: step === i+1 ? C.blue : C.muted, fontWeight: step === i+1 ? 700 : 400, marginTop: 3 }}>{s}</span>
            </div>
            {i < steps.length-1 && <div style={{ width: 24, height: 2, background: step > i+1 ? C.success : C.border, borderRadius: 2, marginBottom: 14 }} />}
          </div>
        ))}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div style={sty.card}>
          <div style={{ fontSize: 16, fontWeight: 700, color: C.navy, marginBottom: 18 }}>¿A quién va dirigida?</div>
          <div style={{ marginBottom: 14 }}>
            <label style={sty.label}>Cliente</label>
            <select style={sty.input} value={clienteNombre} onChange={e => { setClienteNombre(e.target.value); setContacto(CATALOGO_BASE[e.target.value]?.contacto || ""); }}>
              <option value="">— Selecciona —</option>
              {Object.keys(CATALOGO_BASE).map(c => <option key={c} value={c}>{c}</option>)}
              <option value="__nuevo__">+ Nuevo cliente</option>
            </select>
          </div>
          {clienteNombre === "__nuevo__" && <div style={{ marginBottom: 14 }}><label style={sty.label}>Nombre</label><input style={sty.input} value={clienteCustom} onChange={e => setClienteCustom(e.target.value)} placeholder="Nombre de la empresa" /></div>}
          <div style={{ marginBottom: 14 }}><label style={sty.label}>Atención (contacto)</label><input style={sty.input} value={contacto} onChange={e => setContacto(e.target.value)} placeholder="Ej. Andrés Cervantes" /></div>
          <div style={{ marginBottom: 14 }}><label style={sty.label}>Descripción del servicio</label><input style={sty.input} value={descripcion} onChange={e => setDescripcion(e.target.value)} placeholder="Ej. Producción de estuche e instructivo" /></div>
          <div style={{ textAlign: "right" }}><button style={sty.btn()} onClick={() => setStep(2)} disabled={!clienteFinal}>Siguiente →</button></div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div style={sty.card}>
          <div style={{ fontSize: 16, fontWeight: 700, color: C.navy, marginBottom: 4 }}>Productos y precios</div>
          <div style={{ fontSize: 12, color: C.slate, marginBottom: 16 }}>Selecciona el producto, luego elige el precio entre las opciones disponibles.</div>
          {catData && (
            <div style={{ marginBottom: 20 }}>
              <label style={sty.label}>Catálogo de {clienteFinal}</label>
              <div style={{ border: `1.5px solid ${C.border}`, borderRadius: 10, overflow: "hidden", maxHeight: 320, overflowY: "auto" }}>
                {catData.productos.map((p, i) => {
                  const sel = selProductos.find(s => s.desc === p.desc);
                  const elegidoIdx = preciosElegidos[p.desc] ?? 0;
                  return (
                    <div key={i} style={{ borderBottom: `1px solid ${C.border}`, background: sel ? C.pale : C.white }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", cursor: "pointer" }} onClick={() => toggleProducto(p)}>
                        <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${sel ? C.blue : C.muted}`, background: sel ? C.blue : "transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {sel && <span style={{ color: C.white, fontSize: 12, fontWeight: 700 }}>✓</span>}
                        </div>
                        <span style={{ flex: 1, fontSize: 13, color: C.dark }}>{p.desc}</span>
                        <span style={{ fontSize: 11, color: C.slate }}>x {p.unidad}</span>
                      </div>
                      <div style={{ paddingLeft: 44, paddingBottom: 10, paddingRight: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {p.precios.map((pr, pi) => (
                          <button key={pi} onClick={() => setPrecioElegido(p.desc, pi, p.precios, p.unidad)} style={{ padding: "4px 12px", borderRadius: 20, border: `1.5px solid ${elegidoIdx === pi ? C.blue : C.border}`, background: elegidoIdx === pi ? C.blue : C.white, color: elegidoIdx === pi ? C.white : C.slate, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{fmt(pr)}</button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <div style={{ background: C.pale, borderRadius: 10, padding: 14, marginBottom: 16 }}>
            <label style={sty.label}>Agregar manual</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input style={{ ...sty.input, flex: 2, minWidth: 140 }} value={prodManualDesc} onChange={e => setProdManualDesc(e.target.value)} placeholder="Descripción" />
              <input style={{ ...sty.input, flex: 1, minWidth: 80 }} type="number" value={prodManualPrecio} onChange={e => setProdManualPrecio(e.target.value)} placeholder="Precio" />
              <select style={{ ...sty.input, flex: 1, minWidth: 80 }} value={prodManualUnidad} onChange={e => setProdManualUnidad(e.target.value)}>
                {["pza","charola","cajilla","servicio","frasco","caja"].map(u => <option key={u}>{u}</option>)}
              </select>
              <button style={sty.btn("outline")} onClick={addManual}>+ Agregar</button>
            </div>
          </div>
          {selProductos.length > 0 && (
            <div style={{ background: C.pale, borderRadius: 8, padding: 12, marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.blue, marginBottom: 8 }}>SELECCIONADOS ({selProductos.length})</div>
              {selProductos.map((p, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, padding: "4px 0", borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ flex: 1 }}>{p.desc}</span>
                  <span style={{ fontWeight: 700, color: C.blue, marginRight: 12 }}>{fmt(p.precio)} / {p.unidad}</span>
                  <button onClick={() => setSelProductos(prev => prev.filter((_, idx) => idx !== i))} style={{ background: "none", border: "none", cursor: "pointer", color: C.danger, fontSize: 16 }}>×</button>
                </div>
              ))}
            </div>
          )}
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button style={sty.btn("ghost")} onClick={() => setStep(1)}>← Atrás</button>
            <button style={sty.btn()} onClick={() => setStep(3)}>Siguiente →</button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div style={sty.card}>
          <div style={{ fontSize: 16, fontWeight: 700, color: C.navy, marginBottom: 4 }}>Proceso de maquila</div>
          <div style={{ fontSize: 12, color: C.slate, marginBottom: 16 }}>Las activas se enumerarán en orden en la cotización.</div>
          {todasActividades.map((a, i) => (
            <div key={i} onClick={() => toggleActividad(i)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, marginBottom: 6, cursor: "pointer", background: a.activa ? C.pale : "#f8fafc", border: `1.5px solid ${a.activa ? C.sky : C.border}` }}>
              <div style={{ width: 20, height: 20, borderRadius: 4, flexShrink: 0, border: `2px solid ${a.activa ? C.blue : C.muted}`, background: a.activa ? C.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {a.activa && <span style={{ color: C.white, fontSize: 11, fontWeight: 700 }}>✓</span>}
              </div>
              <span style={{ fontSize: 13, color: a.activa ? C.dark : C.muted }}>{a.texto}</span>
            </div>
          ))}
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <input style={{ ...sty.input, flex: 1 }} value={actividadNueva} onChange={e => setActividadNueva(e.target.value)} placeholder="Nueva actividad (se guardará para próximas)..." onKeyDown={e => e.key === "Enter" && addActividad()} />
            <button style={sty.btn("outline")} onClick={addActividad}>+ Guardar</button>
          </div>
          <div style={{ marginTop: 14 }}><label style={sty.label}>Nota adicional</label><input style={sty.input} value={notas} onChange={e => setNotas(e.target.value)} placeholder="Ej. Se acuerda respetar fechas de envío..." /></div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
            <button style={sty.btn("ghost")} onClick={() => setStep(2)}>← Atrás</button>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={sty.btn("outline")} onClick={() => guardarCotizacion(true)}>💾 Guardar como plantilla</button>
              <button style={sty.btn()} onClick={() => guardarCotizacion(false)}>Ver cotización →</button>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <CotizacionPreview
          data={{ cliente: clienteFinal, contacto, descripcion, actividades: todasActividades, productos: selProductos, notas }}
          onBack={() => setStep(3)}
          onNueva={() => { setStep(1); setClienteNombre(""); setContacto(""); setDescripcion(""); setSelProductos([]); setNotas(""); setActividades(ACTIVIDADES_BASE.map(t => ({ texto: t, activa: true }))); }}
        />
      )}
    </div>
  );
}

// ── MIS COTIZACIONES ─────────────────────────────────────────────────────────
function MisCotizaciones({ cotizaciones, templates, onDelete }) {
  const [filtro, setFiltro] = useState("");
  const [tab, setTab] = useState("todas");
  const lista = tab === "templates" ? templates : cotizaciones;
  const filtradas = lista.filter(c => (c.cliente || "").toLowerCase().includes(filtro.toLowerCase()) || (c.descripcion || "").toLowerCase().includes(filtro.toLowerCase()));

  return (
    <div>
      <h2 style={{ color: C.navy, fontSize: 22, fontWeight: 800, marginBottom: 16 }}>Mis Cotizaciones</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        {["todas", "templates"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ ...sty.btn(tab === t ? "primary" : "ghost"), padding: "7px 18px" }}>
            {t === "todas" ? `📋 Todas (${cotizaciones.length})` : `💾 Plantillas (${templates.length})`}
          </button>
        ))}
        <input style={{ ...sty.input, maxWidth: 220, marginLeft: "auto" }} placeholder="Buscar..." value={filtro} onChange={e => setFiltro(e.target.value)} />
      </div>
      {filtradas.length === 0 ? (
        <div style={{ textAlign: "center", padding: 40, color: C.muted }}><div style={{ fontSize: 32, marginBottom: 8 }}>📂</div><div>No hay cotizaciones aún.</div></div>
      ) : filtradas.map(c => (
        <div key={c.id} style={{ ...sty.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, color: C.navy, fontSize: 14 }}>{c.cliente}</div>
            <div style={{ fontSize: 12, color: C.slate }}>{c.descripcion} · {c.fecha}</div>
            <div style={{ fontSize: 12, color: C.light, marginTop: 2 }}>{(c.productos || []).length} producto(s) · {(c.actividades || []).length} actividad(es)</div>
          </div>
          <button onClick={() => onDelete(c.id)} style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, fontSize: 18 }}>🗑</button>
        </div>
      ))}
    </div>
  );
}

// ── CONTROL FACTURAS ─────────────────────────────────────────────────────────
function ControlFacturas({ facturas, onGuardar, onToggleEstatus, onEliminar }) {
  const [form, setForm] = useState({ cliente: "", factura: "", fecha: "", descripcion: "", total: "", estatus: "Pendiente", notas: "" });
  const [filtroCliente, setFiltroCliente] = useState("");
  const [mostrarForm, setMostrarForm] = useState(false);

  const clientesList = [...new Set([...Object.keys(CATALOGO_BASE), ...facturas.map(f => f.cliente)])].sort();
  const filtradas = facturas.filter(f => !filtroCliente || f.cliente === filtroCliente);
  const totalPend = filtradas.filter(f => f.estatus === "Pendiente").reduce((s, f) => s + Number(f.total || 0), 0);
  const totalPag = filtradas.filter(f => f.estatus === "Pagado").reduce((s, f) => s + Number(f.total || 0), 0);

  const guardar = async () => {
    if (!form.cliente || !form.total) return;
    await onGuardar({ ...form, id: uid(), total: Number(form.total) });
    setForm({ cliente: "", factura: "", fecha: "", descripcion: "", total: "", estatus: "Pendiente", notas: "" });
    setMostrarForm(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ color: C.navy, fontSize: 22, fontWeight: 800, margin: 0 }}>Control de Facturas</h2>
        <button style={sty.btn()} onClick={() => setMostrarForm(!mostrarForm)}>+ Registrar factura</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        <div style={{ background: C.pale, borderRadius: 10, padding: 14, border: `1.5px solid ${C.border}` }}>
          <div style={{ fontSize: 11, color: C.slate, textTransform: "uppercase" }}>Por cobrar</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: C.danger }}>{fmt(totalPend)}</div>
        </div>
        <div style={{ background: "#f0fdf4", borderRadius: 10, padding: 14, border: "1.5px solid #bbf7d0" }}>
          <div style={{ fontSize: 11, color: C.slate, textTransform: "uppercase" }}>Cobrado</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: C.success }}>{fmt(totalPag)}</div>
        </div>
      </div>
      {mostrarForm && (
        <div style={{ ...sty.card, border: `1.5px solid ${C.sky}` }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.navy, marginBottom: 14 }}>Nueva factura</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div><label style={sty.label}>Cliente</label>
              <select style={sty.input} value={form.cliente} onChange={e => setForm(p => ({ ...p, cliente: e.target.value }))}>
                <option value="">— Selecciona —</option>
                {clientesList.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div><label style={sty.label}>No. de Factura</label><input style={sty.input} value={form.factura} onChange={e => setForm(p => ({ ...p, factura: e.target.value }))} placeholder="Ej. F-2026-001" /></div>
            <div><label style={sty.label}>Fecha</label><input style={sty.input} type="date" value={form.fecha} onChange={e => setForm(p => ({ ...p, fecha: e.target.value }))} /></div>
            <div><label style={sty.label}>Total (sin IVA)</label><input style={sty.input} type="number" value={form.total} onChange={e => setForm(p => ({ ...p, total: e.target.value }))} placeholder="0.00" /></div>
            <div style={{ gridColumn: "1/-1" }}><label style={sty.label}>Descripción</label><input style={sty.input} value={form.descripcion} onChange={e => setForm(p => ({ ...p, descripcion: e.target.value }))} placeholder="Ej. Acondicionamiento HYPERLUB 5" /></div>
            <div><label style={sty.label}>Estatus</label>
              <select style={sty.input} value={form.estatus} onChange={e => setForm(p => ({ ...p, estatus: e.target.value }))}>
                <option>Pendiente</option><option>Pagado</option><option>En revisión</option>
              </select>
            </div>
            <div><label style={sty.label}>Notas</label><input style={sty.input} value={form.notas} onChange={e => setForm(p => ({ ...p, notas: e.target.value }))} placeholder="Notas adicionales..." /></div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <button style={sty.btn()} onClick={guardar}>Guardar factura</button>
            <button style={sty.btn("ghost")} onClick={() => setMostrarForm(false)}>Cancelar</button>
          </div>
        </div>
      )}
      <div style={{ marginBottom: 12 }}>
        <select style={{ ...sty.input, maxWidth: 260 }} value={filtroCliente} onChange={e => setFiltroCliente(e.target.value)}>
          <option value="">Todos los clientes</option>
          {[...new Set(facturas.map(f => f.cliente))].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      {filtradas.length === 0 ? (
        <div style={{ textAlign: "center", padding: 40, color: C.muted }}><div style={{ fontSize: 32, marginBottom: 8 }}>🧾</div><div>No hay facturas registradas aún.</div></div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ background: C.pale }}>{["Cliente","Factura","Fecha","Descripción","Total","Estatus",""].map(h => <th key={h} style={{ padding: "9px 10px", textAlign: "left", fontSize: 11, color: C.navy }}>{h}</th>)}</tr></thead>
            <tbody>
              {filtradas.map(f => (
                <tr key={f.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: "8px 10px", fontWeight: 600 }}>{f.cliente}</td>
                  <td style={{ padding: "8px 10px", color: C.slate }}>{f.factura}</td>
                  <td style={{ padding: "8px 10px", color: C.slate }}>{f.fecha}</td>
                  <td style={{ padding: "8px 10px" }}>{f.descripcion}</td>
                  <td style={{ padding: "8px 10px", fontWeight: 700, color: C.blue }}>{fmt(f.total)}</td>
                  <td style={{ padding: "8px 10px" }}>
                    <span onClick={() => onToggleEstatus(f.id, f.estatus)} style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: "pointer", background: f.estatus === "Pagado" ? "#dcfce7" : f.estatus === "Pendiente" ? "#fee2e2" : "#fef9c3", color: f.estatus === "Pagado" ? C.success : f.estatus === "Pendiente" ? C.danger : C.warn }}>{f.estatus}</span>
                  </td>
                  <td style={{ padding: "8px 10px" }}><button onClick={() => onEliminar(f.id)} style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, fontSize: 16 }}>🗑</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── APP SHELL ─────────────────────────────────────────────────────────────────
export default function AureaPlataforma() {
  const [nav, setNav] = useState("dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cotizaciones, setCotizaciones] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [facturas, setFacturas] = useState([]);
  const [actExtrasDB, setActExtrasDB] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar datos desde Supabase
  useEffect(() => {
    const fetchAll = async () => {
      const [{ data: cots }, { data: facts }, { data: acts }] = await Promise.all([
        supabase.from("cotizaciones").select("*").order("created_at", { ascending: false }),
        supabase.from("facturas").select("*").order("created_at", { ascending: false }),
        supabase.from("actividades_extra").select("texto"),
      ]);
      setCotizaciones((cots || []).filter(c => !c.es_template));
      setTemplates((cots || []).filter(c => c.es_template));
      setFacturas(facts || []);
      setActExtrasDB((acts || []).map(a => a.texto));
      setLoading(false);
    };
    fetchAll();
  }, []);

  const handleSaveCot = async (cot, asTemplate) => {
    const { data } = await supabase.from("cotizaciones").insert([{ ...cot, es_template: asTemplate }]).select().single();
    if (data) {
      if (asTemplate) setTemplates(prev => [data, ...prev]);
      else setCotizaciones(prev => [data, ...prev]);
    }
  };

  const handleDeleteCot = async (id) => {
    await supabase.from("cotizaciones").delete().eq("id", id);
    setCotizaciones(prev => prev.filter(c => c.id !== id));
    setTemplates(prev => prev.filter(c => c.id !== id));
  };

  const handleGuardarFactura = async (f) => {
    const { data } = await supabase.from("facturas").insert([f]).select().single();
    if (data) setFacturas(prev => [data, ...prev]);
  };

  const handleToggleEstatus = async (id, estatus) => {
    const nuevo = estatus === "Pagado" ? "Pendiente" : "Pagado";
    await supabase.from("facturas").update({ estatus: nuevo }).eq("id", id);
    setFacturas(prev => prev.map(f => f.id === id ? { ...f, estatus: nuevo } : f));
  };

  const handleEliminarFactura = async (id) => {
    await supabase.from("facturas").delete().eq("id", id);
    setFacturas(prev => prev.filter(f => f.id !== id));
  };

  const navLabel = NAV_ITEMS.find(n => n.id === nav)?.label || "";

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: C.pale, flexDirection: "column", gap: 16 }}>
      <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg, ${C.navy}, ${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", color: C.white, fontWeight: 800, fontSize: 18 }}>AQ</div>
      <div style={{ color: C.navy, fontWeight: 600 }}>Cargando plataforma...</div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f1f5f9", position: "relative" }}>
      {/* BACKDROP */}
      {drawerOpen && <div onClick={() => setDrawerOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(10,20,50,.45)", zIndex: 40, backdropFilter: "blur(2px)" }} />}

      {/* DRAWER */}
      <div style={{ position: "fixed", top: 0, left: 0, height: "100vh", width: 256, background: `linear-gradient(180deg, ${C.navy} 0%, ${C.blue} 100%)`, zIndex: 50, display: "flex", flexDirection: "column", transform: drawerOpen ? "translateX(0)" : "translateX(-100%)", transition: "transform .28s cubic-bezier(.4,0,.2,1)", boxShadow: drawerOpen ? "6px 0 32px rgba(10,20,80,.3)" : "none" }}>
        <div style={{ padding: "24px 20px 18px", borderBottom: "1px solid rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div><div style={{ color: C.white, fontWeight: 800, fontSize: 17 }}>AUREA QUÍMICA</div><div style={{ color: C.sky, fontSize: 9, letterSpacing: 1.8, marginTop: 3 }}>PLATAFORMA DE GESTIÓN</div></div>
          <button onClick={() => setDrawerOpen(false)} style={{ background: "rgba(255,255,255,.1)", border: "none", borderRadius: 8, color: C.white, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        <nav style={{ flex: 1, padding: "16px 0" }}>
          {NAV_ITEMS.map(item => (
            <div key={item.id} onClick={() => { setNav(item.id); setDrawerOpen(false); }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 22px", cursor: "pointer", background: nav === item.id ? "rgba(255,255,255,.15)" : "transparent", borderLeft: nav === item.id ? `4px solid ${C.sky}` : "4px solid transparent", color: nav === item.id ? C.white : "rgba(255,255,255,.65)" }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <span style={{ fontSize: 14, fontWeight: nav === item.id ? 700 : 400 }}>{item.label}</span>
            </div>
          ))}
        </nav>
        <div style={{ padding: "16px 22px", borderTop: "1px solid rgba(255,255,255,.1)", fontSize: 11, color: "rgba(255,255,255,.35)", lineHeight: 1.6 }}>
          <div>{EMPRESA.razon}</div><div>{EMPRESA.tel}</div>
        </div>
      </div>

      {/* TOPBAR */}
      <div style={{ position: "sticky", top: 0, zIndex: 30, background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", height: 58, display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 10px rgba(15,45,107,.07)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={() => setDrawerOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, display: "flex", flexDirection: "column", gap: 5 }}>
            {[0,1,2].map(i => <div key={i} style={{ width: 22, height: 2.5, background: C.navy, borderRadius: 2 }} />)}
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 12, color: C.muted }}>Aurea Química</span>
            <span style={{ fontSize: 12, color: C.muted }}>/</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{navLabel}</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, color: C.muted }}>{todayStr()}</span>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${C.navy}, ${C.blue})`, color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13 }}>IA</div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: "28px 24px 48px", maxWidth: 1100, margin: "0 auto" }}>
        {nav === "dashboard" && <Dashboard cotizaciones={cotizaciones} facturas={facturas} />}
        {nav === "cotizador" && <Cotizador onSave={handleSaveCot} templates={templates} actExtrasDB={actExtrasDB} />}
        {nav === "cotizaciones" && <MisCotizaciones cotizaciones={cotizaciones} templates={templates} onDelete={handleDeleteCot} />}
        {nav === "facturas" && <ControlFacturas facturas={facturas} onGuardar={handleGuardarFactura} onToggleEstatus={handleToggleEstatus} onEliminar={handleEliminarFactura} />}
      </div>
    </div>
  );
}
