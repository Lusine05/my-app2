import { useState } from "react";
import './App.css';
export default function App() {
  const[products,setProducts]=useState([
    {id:101,title:"Psychology",price:28,picture:"https://m.media-amazon.com/images/I/81LDP+GDKVL._UF1000,1000_QL80_.jpg"},
    {id:102,title:"Physics",price:29.6,picture:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtUzKzYKtczSq8XJeN6zCrFhSx-1Ybh3c-yQ&s"},
    {id:103,title:"History",price:30.4,picture:"https://bookazine.com.hk/cdn/shop/products/68fa1af4cb73f919f620253ca990118e.jpg?v=1589010646"},
    {id:105,title:"Design",price:31,picture:"https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.amazon.com%2FDesign-Book-author%2Fdp%2F0241257077&psig=AOvVaw1Zk_IbxFbqXcLfRbMeWGTn&ust=1756281699711000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIDq_66BqI8DFQAAAAAdAAAAABAE"},
    {id:106,title:"Sociology",price:34.6,picture:"https://m.media-amazon.com/images/I/81z-Pj9NxjL._UF1000,1000_QL80_.jpg"},
    {id:107,title:"Biology",price:35.9,picture:"https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.amazon.co.uk%2FBiology-Book-Ideas-Simply-Explained%2Fdp%2F0241437466&psig=AOvVaw2xs3MLvl4D-L-iwn7qe0bj&ust=1756281780045000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCJD43s6BqI8DFQAAAAAdAAAAABAE"},
    {id:108,title:"Psychology2",price:38,picture:"https://m.media-amazon.com/images/I/81LDP+GDKVL._UF1000,1000_QL80_.jpg"}
  ])
  const[basket,setBasket]=useState([])
  const moveToCart=product =>{
    const found=basket.find(item=>item.id === product.id)
    if(!found){
      setBasket([...basket,{...product,quantity:1}])
    }else{
      found.quantity++;
      setBasket([...basket])
    }
  }
  const increaseQuantity = (id) => {
  const updated = basket.map(item => {
    if(item.id === id) {
      return { ...item, quantity: item.quantity + 1 };
    }
    return item;
  });
  setBasket(updated);
}
const decreaseQuantity = (id) => {
  const updated = basket.map(item => {
    if(item.id === id && item.quantity > 1) {
      return { ...item, quantity: item.quantity - 1 };
    }
    return item;
  });
  setBasket(updated);
}
const removeItem = (id) => {
  const updated = basket.filter(item => item.id !== id);
  setBasket(updated);
}
const [sortField, setSortField] = useState(null);
const sortBasket = (field) => {
  const sorted = [...basket];
  sorted.sort((a, b) => {
    if (field === 'title') {
      return a.title.localeCompare(b.title);
    } else if (field === 'subtotal') {
      return (a.price * a.quantity) - (b.price * b.quantity);
    } else {
      return a[field] - b[field];
    }
  });
  setBasket(sorted);
};
return (
    <div className="container">
      <h1 className="display-3">Shopping Cart</h1>
      <div className="row">
        <div className="col-md-8">
          <h2>Products</h2>
          <div className="row">
          {
            products.map(product => <div key={product.id} className="col-md-4 my-2">
              <img
                src={product.picture}
                style={{width:170,height:200}}
              />
                <p>{product.title}</p>
                <p className="text-danger">{product.price}USD</p>
                <button onClick={()=>moveToCart(product)}className="btn btn-outline-danger">+</button>
              </div>
            )
          }
          </div>
        </div>
        <div className="col-md-4">
          <h2>Basket</h2>
          <table className="table table-dark table-bordered">
            <thead>
              <tr>
                <th onClick={()=>sortBasket('title')}>Product</th>
                <th onClick={()=>sortBasket('price')}>Price</th>
                <th>Quantity</th>
                <th onClick={()=>sortBasket('subtotal')}>Subtotal</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {
                basket.map(item=>{
                  return <tr key={item.id}>
                     <td>{item.title}</td>
                     <td>{item.price}  USD</td>
                     <td>x {item.quantity}</td>
                     <td>{item.price * item.quantity} USD</td>
                     <td>
                      <button onClick={()=>increaseQuantity(item.id)} className="btn btn-outline-success btn-sm">+</button>
                      <button onClick={()=>decreaseQuantity(item.id)} disabled={item.quantity <2} className="btn btn-outline-warning btn-sm">-</button>
                      <button onClick={()=>removeItem(item.id)} className="btn btn-outline-danger btn-sm">x</button>
                     </td>
                  </tr>
              })
            }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
