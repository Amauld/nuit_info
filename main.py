from pyscript import document, when


@when("submit", "#form")
def hello(event):
    event.preventDefault()  # évite le rechargement de la page
    name = document.querySelector("#name").value.strip()
    document.querySelector("#out").textContent = f"Salut {name} !"


document.querySelector("#btn").disabled = False
document.querySelector("#out").textContent = "Prêt."
