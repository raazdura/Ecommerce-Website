const { default: SummaryApi } = require("../common")

const fetchRecommendations = async(productId)=>{
    const response = await fetch(SummaryApi.recommendations.url+productId+"/recommendations",{
        method : SummaryApi.recommendations.method,
        headers : {
            "content-type" : "application/json"
        }
    })

    const dataResponse = await response.json()

    return dataResponse
}

export default fetchRecommendations