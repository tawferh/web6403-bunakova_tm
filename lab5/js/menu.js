const drinksRows = document.querySelector("#drinks-rows");
const drinksStatus = document.querySelector("#drinks-status");
const drinksUrl = "http://127.0.0.1:8000/drinks";

async function loadDrinks() {
	try {
		const response = await fetch(drinksUrl, { cache: "no-store" });

		if (!response.ok) {
			throw new Error(`Код ответа: ${response.status}.`);
		}

		const result = await response.json();

		const rows = result.data.map((drink) => {
			const row = document.createElement("tr");

			row.insertCell().textContent = drink.name;
			row.insertCell().textContent = drink.volume;
			row.insertCell().textContent = drink.price;

			return row;
		});

		drinksRows.replaceChildren(...rows);
		drinksStatus.textContent = "";
	} catch (error) {
		console.error("Ошибка загрузки меню:", error);
		drinksStatus.textContent =
			"Не удалось загрузить меню. Повторим запрос через пять минут.";
	}
}

loadDrinks();
setInterval(loadDrinks, 5 * 60 * 1000);