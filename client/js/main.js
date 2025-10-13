document.addEventListener('DOMContentLoaded', async function() {
    const result = getAllAdvertisements();
    console.log("tsarted");
    async function getAllAdvertisements() {
      const url = "http://localhost:3000/api/advertisements/getAllAdvertisements";
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        console.log(result);
      } catch (error) {
        console.error(error.message);
      }
    }
})
