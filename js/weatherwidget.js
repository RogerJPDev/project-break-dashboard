const API_KEY = '387897b9848e4aeca52193335262611';

function getCoordinates() {
    return new Promise((resolve, reject)=>{
        if(!navigator.geolocation){
            reject(new Error("Tu localización no esta disponible"));
            return;
        }
    navigator.geolocation.getCurrentPosition(
        (position) => resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
        }),
        (error) => reject(new Error(error.message)),
        {timeout: 10000}
    );
    });
}

async function getCity(lat, lon){
    const map = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2&zoom=14&accept-language=es`;

    const response = await fetch(map);
    if(!response.ok) throw new Error(`Error http: ${response.status}`);
    const data = await response.json();
    const address = data.address;
    const city = address.city || address.town|| address.village || address.borough;
    const neighbourhood = address.neighbourhood || address.suburb;
    
    if (!city) throw new Error("No encontramos tu ciudad");
    return {city, neighbourhood};

}

async function getLocation (){
    try {
        const {lat, lon} = await getCoordinates();
        const {city, neighbourhood} = await getCity(lat, lon);
        return {
            query: city,
            name: neighbourhood ? `${neighbourhood}, ${city}`: city,
        };
    } catch (error) {
            throw new Error('Ubicacion desconocida');
        }
}
