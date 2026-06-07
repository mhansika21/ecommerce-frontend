<div className="wishlist-item-info">
  <h3>{item.name}</h3>

  <p>Price: ₹{item.price}</p>

  <p>Size: {item.size}</p>

  <p>Rating: ⭐ {item.rating}</p>

  <button onClick={() => addToCart(item.id, item.size)}>
    Move To Bag
  </button>

  <button onClick={() => removeFromWishlist(item.id)}>
    Remove
  </button>
</div>