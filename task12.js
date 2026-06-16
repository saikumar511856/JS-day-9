function fetchPlanBenefits() {
    let plan = prompt("Enter your tier (Mobile / Basic / Standard / Premium):").toLowerCase();

    let benefits = plan === "mobile" ? "Personal mobile display limits" 
                 : plan === "basic" ? "Standard HD resolution rules" 
                 : plan === "standard" ? "Dual concurrent screen configurations" 
                 : plan === "premium" ? "Ultra-definition matching systems" 
                 : "Invalid profile selector applied";

    console.log(benefits);
}
fetchPlanBenefits();