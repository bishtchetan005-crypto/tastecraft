import MenuBanner from "../components/MenuBanner";
import FamousDishes from "../components/FamousDishes";
import MenuSection from "../components/MenuSection";
import FoodSlider from "../components/FoodSlider";



function Menu(){

return(

<div className="menu-page">

<MenuBanner/>

<FamousDishes/>

<MenuSection
title="🇮🇳 Indian Food"
foods="indian"
/>

<MenuSection
  title="🌍 International Cuisine"
  foods="international"
/>


<MenuSection
  title="🍰 Delicious Desserts"
  foods="desserts"
/>

<FoodSlider title="🍳 Breakfast"type="breakfast"/>


<FoodSlider title="🍛 Lunch"type="lunch"/>

<FoodSlider title="🌙 Dinner"type="dinner"/>

</div>

)}

export default Menu;