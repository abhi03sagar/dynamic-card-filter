// User data array-objects with user details
const users = [
    {name: 'Abhinav', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D',
         info: 'Abhinav is a software developer with a passion for open-source projects.'},
    {name: 'John', image: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D',
         info: 'John is a graphic designer who loves creating stunning visuals.'},
    {name: 'Jane', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVvcGxlfGVufDB8fDB8fHww',
         info: 'Jane is a project manager with a knack for keeping teams organized.'},
    {name: 'Doe', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVvcGxlfGVufDB8fDB8fHww',
         info: 'Doe is a data analyst who enjoys working with large datasets.'},
    {name: 'Smith', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D',
         info: 'Smith is a product designer focused on user experience.'},
];

// Display user cards
function showUser(arr){
    arr.forEach((user)=>{
        // Create card elements for each user
        const userCard = document.createElement('div');
        userCard.classList.add('card');

        const img = document.createElement('img');
        img.src = user.image;
        img.alt = user.name;
        img.classList.add('bg-img');

        const blurredBg = document.createElement('div');
        blurredBg.classList.add('blurred-bg');
        blurredBg.style.backgroundImage = `url(${user.image})`;

        const name = document.createElement('h3');
        name.textContent = user.name;

        const info = document.createElement('p');
        info.textContent = user.info;

        const content = document.createElement('div');
        content.classList.add('content');
        // Add elements to the card
        content.appendChild(name);
        content.appendChild(info);

        userCard.appendChild(img);
        userCard.appendChild(blurredBg);
        userCard.appendChild(content);

        // Add user card to the UI
        document.querySelector(".cards").appendChild(userCard);
    });
};

// Default display of all users
showUser(users);

const inp = document.querySelector('input');

// Filter users based on search input
inp.addEventListener("input", function(){
     const filteredUsers = users.filter((user) =>{
          return user.name.toLowerCase().startsWith(inp.value.toLowerCase());
     });
     // Show filtered users
     document.querySelector(".cards").innerHTML = "";
     showUser(filteredUsers);
});