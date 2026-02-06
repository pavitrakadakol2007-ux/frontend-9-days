const Body = () => {
  const foodData = [
    

     {
      id: 1,
      name: "Burger",
      price: 150,
      rating: 4.2,
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349",
    },
    {
      id: 2,
      name: "South indian",
      price: 299,
      rating: 4.5,
      image:
        "https://www.bing.com/th/id/OIP.K_ScF0y1yobcrPOeVTcuZwHaFx?w=193&h=150&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    },
    {
      id: 3,
      name: "Biryani",
      price: 250,
      rating: 4.4,
      image:
        "https://www.bing.com/th/id/OIP.k4xC3lQs22-ibkUtKVCYVAHaFj?w=193&h=145&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    },
    {
      id: 4,
      name: "Pasta",
      price: 200,
      rating: 4.1,
      image:
        "https://www.bing.com/th/id/OIP.64vXNk6FRg6TzVCW7u2zLAHaFj?w=193&h=145&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    },
    {
      id: 5,
      name: "Finger",
      price: 150,
      rating: 4.2,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRV-pEmnTiW4_JOxNwqrrrE46ypC67u5AKAw&s",
    },
    {
      id: 6,
      name: "Pizza",
      price: 299,
      rating: 4.5,
      image:
        "https://www.bing.com/th/id/OIP.RshZ9O7tlxkAWPuF7jKJxwHaE9?w=193&h=135&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    },
    {
      id: 7,
      name: "Rice",
      price: 250,
      rating: 4.4,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpvG30QPM0NUAdwlyryzeTQkcoyrkVfmQ4-g&s",
    },
    {
      id: 8,
      name: "Maggi",
      price: 200,
      rating: 4.1,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3HqZteitPDzO74OyaodO7tsUMYiR_WomNiA&s",
    },
    {
      id: 9,
      name: "Paneer ",
      price: 150,
      rating: 4.2,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrX3oyLEt6vS3cfkgASjJqt1Ipl5S1PRaWvg&s",
    },
    {
      id: 10,
      name: "palak paneer",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ--IfU3wvJK8cD8TyZG-ViSnIKb1K1JIsYZg&s",
    },
    {
      id: 11,
      name: "Aloo Gobhi",
      price: 250,
      rating: 4.4,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq3IBZHXwZzOm5nk0YJX7_gtiSBELKjgLWmw&s",
    },
    {
      id: 12,
      name: "Rajma",
      price: 200,
      rating: 4.1,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQusKdhb83ixAo8VCgy88s_O4NGC_bB4uA8eQ&s",
    },
    {
      id: 13,
      name: "Dal Fried",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1atwCFYIZ2DPPhDuT9O-66AwkVjE6X7M-pQ&s",
    },
    {
      id: 14,
      name: "Vada pav",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA1NK0GcSVwC6eOrU7NuQmwm1c3CjBM1TrFw&s",
    },
     {
      id: 15,
      name: "Navaratri Thali",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzb7sD6CkQiMaGC9xAJx8SaMhnBVoyRKwajQ&s",
    },
    {
      id: 16,
      name: "Chocolate Milkshake",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFAhociJXZ690gjL_GYsKaAyI-SgNpVtS9UA&s",
    },
    {
      id: 17,
      name: "kaju butter masala",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8XlJpHP8N3JQX8qk3FAkuWZKN1QuLEmIkww&s",
    },
     {
      id: 18,
      name: "Choco Lava Cake",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIuUp88bxA-tN-bfIPvxlQY_2V_BZFI8022A&s",
    },
    {
      id: 19,
      name: "Masal dosa",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxu2PO9N9yZ7JSI-PyptENsXmOWa1_1IPL7A&s",
    },
    {
      id: 20,
      name: "Mango Thick Shake",
      price: 299,
      rating: 4.5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYPVYqfv7aFyi-LK0iocTE30W8T9yi4t_lNg&s",
    },
    
    
  ];

  // create 20 cards
  const items = Array.from({ length: 20 }, (_, index) => ({
    ...foodData[index % foodData.length],
    id: index + 1,
  }));

  return (
    <div className="body">
      {items.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>₹ {item.price}</p>
          <p>⭐ {item.rating}</p>
        </div>
      ))}
    </div>
  );
};

export default Body;
