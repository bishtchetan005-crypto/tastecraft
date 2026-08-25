import "./ChefSection.css";
import chefData from "../data/chefData";

function ChefSection() {

return(

<section className="chef-section">

<h2>👨‍🍳 Meet Our Master Chefs</h2>

<p className="chef-subtitle">
Passionate chefs crafting unforgettable dining experiences around the world.
</p>

<div className="chef-container">

{chefData.map((chef)=>(

<div
className="chef-card"
key={chef.id}
>

<img
src={chef.image}
alt={chef.name}
/>

<div className="chef-content">

<h3>{chef.name}</h3>

<p>{chef.speciality}</p>

<p>{chef.branch}</p>

<p>{chef.experience}</p>

<div className="chef-dish">

🍽 <strong>Popular Dish</strong>

<p>{chef.dish}</p>

</div>

</div>

</div>

))}

</div>

</section>

)

}

export default ChefSection;