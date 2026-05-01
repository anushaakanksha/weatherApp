import Product from "./Product.jsx";

export default function ProductTab() {

let styles={
  display:"flex",
  flexWrap:"wrap",
  justifyContent:"center",
  alignItems:"center",
}

  return (
    <div style={styles}>
      <Product title="Mobile-Phone" idx={0} />
      <Product title="Apple-Pen" idx={1} />
      <Product title="Keyboard" idx={2} />
      <Product title="Laptop" idx={3} />
    </div>
  );
}