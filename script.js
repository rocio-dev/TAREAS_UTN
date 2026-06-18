const tweets = [
    {
        id: 1,
        content: 'Cuidado con Cabo Verde!',
        author_name: 'Argento2.0',
        likes: 4500,
        retweets: 500,
        comments: [
            {
                author_name: 'Pepesito123',
                content: 'Uno que la vio es la cobra' 
            },
            {
                author_name: 'Juan',
                content: 'Increible'
            }
            
            ],
            attachments: [
            'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Flag_of_Cape_Verde.svg/250px-Flag_of_Cape_Verde.svg.png'
        ]
    },
]


function renderImag (url){
    return '<img src= ${url[0]}>'
}

function renderComent (arrayComents){
    let comments =''
    for (let comment of arrayComents){
        resultado +=
        `<li> 
        <h3> ${comment.author_name} </h3>
        <p>
        ${comment.content}
        </p>
    </li> `
    }
    return resultado
}

function renderTweet(tweets){
    const contenedor = document.getElementById ('contenedor')
    if (contenedor){
        let resultado = '' 
        for (const tweet of tweets){
            resultado = resultado +`
            <div> 
            <h3>${tweet.author_name}</h3>
            <div class= imag> ${renderImag (tweets.attachments)} </div>
            <div class= comentarios> ${renderComent (tweets.comments)} </div>
            <div>
            <button>
            Likes ${tweet.likes}
            </button>
            <button>
            Retweets ${tweet.retweets}
            </button>
                    </div>
                    <hr/>
                </div>`;
        }
        contenedor.innerHTML = resultado
    }

}
renderTweet (tweets)