function topRatedRestaurant(restaurants) {
    // Write your code here
      if (!Array.isArray(restaurants) || restaurants.length == 0) {
        return "Invalid";
    }

    let i,top = restaurants[0];
    for (i = 1; i < restaurants.length; i++) {
        if (restaurants[i].rating > top.rating) {
            top = restaurants[i];
        }
    }

    return top.name.toUpperCase();
}