import { useState } from "react";

const ShoppingCart = () => {
    //products
    const [products, setProducts] = useState([])
    //Product Name
    const [productName, setProducName] = useState("")
    //ProductPrice
    const [productPrice, setProductPrice] = useState('')

    // method
    const handleAddProduct = () => {
      if (productName.trim() !== "" && productPrice.trim () !== ""){
        const newProduct = {
          id: Date.now(),
          name: productName,
          price: parseFloat(productPrice) ,
          quantity: 1
        }

        setProducts([...products, newProduct]);
      }

      setProducName("")
      setProductPrice("")
    }

    //Remove product
    const removeProduct =(id) =>{

      const updateProduct = products.filter(product => product.id !== id);
      setProducts(updateProduct)
      // console.log("id",id)

    }

    const increaseQuantity = (id) => {
      const updatedProducts = products.map(product => (
        product.id === id
          ? { ...product, quantity: product.quantity + 1 }
          : product
      ));

      console.log(updatedProducts);
      setProducts(updatedProducts)
    };

      const decreaseQuantity = (id) => {
      const updatedProducts = products.map(product => (
        product.id === id  && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      ));

      console.log(updatedProducts);
      setProducts(updatedProducts)
    };


    const totalPrice = products.reduce ((total, product) => total + product.price * product.quantity,0)
   
    return (
  <div>
    <h2>Simple Shopping Cart</h2>

    <div>
      <h3>Add Product</h3>
      <input type="text" placeholder="Enter the product Name" 
      onChange={(e)=> setProducName(e.target.value)} value={productName}/>
      <input type="number" placeholder="Enter the product price" min={0}
       onChange={(e)=> setProductPrice(e.target.value)} value={productPrice}/>
      <button onClick={handleAddProduct} >Add</button>
    </div>

    {
      products.length > 0 ? (
        <>
          <h3>Products in cart</h3>
          <ul>
            {
              products.map(product => (
                <li key={product.id}>
                  <strong>{product.name}</strong> - ${product.price.toFixed(2)}

                  <div>
                    Quantity:
                    <button onClick={()=>decreaseQuantity(product.id)} >-</button>
                    {product.quantity}
                    <button onClick={()=>increaseQuantity(product.id)}>+</button>
                  </div>

                  <div>
                    <button onClick={ ()=> removeProduct (product.id)}>Remove</button>
                  </div>
                </li>
              ))
            }
          </ul>

          <h4>Total Price ${totalPrice}</h4>
        </>
      ) : (
        <p>the cart is empty</p>
      )
    }

  </div>
);
}

export default ShoppingCart;