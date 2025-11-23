// All Api Requests
async function FetchAllRecipes() {
    try {
        let Response = await fetch('https://dummyjson.com/recipes');
        if (!Response.ok) {
            throw new Error("Problem in data fetching .....")
        }
        return await Response.json();
    }
    catch (e) {
        console.log(e)
    }

}
async function getAllTags() {
    try {

        let response = await fetch('https://dummyjson.com/recipes/tags');

        if (!response.ok) throw new Error("Problem in Fetching tags ")

        return await response.json();
    }
    catch (e) {
        console.log(e);
    }

}

async function SearchByTagName(tag) {
    try {

        let response = await fetch(`https://dummyjson.com/recipes/tag/${tag}`);

        if (!response.ok) throw new Error("Problem in Fetching tags ")

        return await response.json();
    }
    catch (e) {
        console.log(e);
    }

}
export { FetchAllRecipes, getAllTags,SearchByTagName }