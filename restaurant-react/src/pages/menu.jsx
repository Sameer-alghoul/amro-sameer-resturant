const items = [
  { id: 1, name: "Burger", price: 28, img: "/images/burger.jpg" },
  { id: 2, name: "Pizza", price: 32, img: "/images/pizza.jpg" },
  { id: 3, name: "Salad", price: 22, img: "/images/salad.jpg" },
];

export default function Menu() {
  return (
    <div className="page">
      <h1>Menu</h1>

      <div className="menuGrid">
        {items.map(item => (
          <div key={item.id} className="menuCard">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price} ₪</p>
          </div>
        ))}
      </div>
    </div>
  );
}
