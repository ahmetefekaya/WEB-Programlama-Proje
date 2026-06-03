// ============================================================
//  German Torque Garage — script.js
//  Stage 6: JavaScript & DOM Interaction
//
//  Features:
//  1. Product selection via click events → dynamic cart list
//  2. Quantity tracking (same item → qty increments)
//  3. Per-item removal button
//  4. Running total price updated in real time
//  5. Clear all cart button
//  6. Visual button feedback on add
//  7. Cart state saved to localStorage (persists on reload)
// ============================================================

// ── 1. Select DOM elements ──────────────────────────────────
// Selects ALL buttons with data-name + data-price: product cards AND table rows
const productButtons = document.querySelectorAll("[data-name][data-price]");
const selectedList   = document.getElementById("selected-list");
const totalPriceEl   = document.getElementById("total-price");
const clearCartBtn   = document.getElementById("clear-cart");

// ── 2. Cart state ───────────────────────────────────────────
// Each item: { name: string, price: number, qty: number }
let cart = loadCart();

// ── 3. Helpers ──────────────────────────────────────────────

/** Format a number as euro price string */
function formatPrice(amount) {
    return "€" + amount.toLocaleString("en-US");
}

/** Sum all item totals in the cart */
function getTotal() {
    return cart.reduce(function (sum, item) {
        return sum + item.price * item.qty;
    }, 0);
}

/** Save cart array to localStorage */
function saveCart() {
    localStorage.setItem("gtg-cart", JSON.stringify(cart));
}

/** Load cart array from localStorage (returns [] if empty) */
function loadCart() {
    try {
        var saved = localStorage.getItem("gtg-cart");
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        return [];
    }
}

// ── 4. Render cart to DOM ───────────────────────────────────

function renderCart() {
    // Clear the current list
    selectedList.innerHTML = "";

    if (cart.length === 0) {
        // Show empty state message
        var emptyLi = document.createElement("li");
        emptyLi.className = "empty-msg";
        emptyLi.textContent = "No packages selected yet.";
        selectedList.appendChild(emptyLi);
    } else {
        // Build one <li> per cart item
        cart.forEach(function (item, index) {
            var li = document.createElement("li");

            // Left side: item name (+ quantity if > 1)
            var nameSpan = document.createElement("span");
            if (item.qty > 1) {
                nameSpan.innerHTML =
                    '<i class="fa-solid fa-check" style="color:#4dfa8a;margin-right:6px;"></i>' +
                    item.name +
                    ' <em style="color:var(--muted);font-size:.82rem;">&times;' + item.qty + "</em>";
            } else {
                nameSpan.innerHTML =
                    '<i class="fa-solid fa-check" style="color:#4dfa8a;margin-right:6px;"></i>' +
                    item.name;
            }

            // Right side: price + remove button
            var rightDiv = document.createElement("div");
            rightDiv.className = "cart-item-right";

            var priceSpan = document.createElement("span");
            priceSpan.className = "cart-item-price";
            priceSpan.textContent = formatPrice(item.price * item.qty);

            // Remove button (decrements qty or removes item)
            var removeBtn = document.createElement("button");
            removeBtn.className = "remove-btn";
            removeBtn.title = "Remove one";
            removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            // Closure captures the current index
            removeBtn.addEventListener("click", (function (i) {
                return function () { removeItem(i); };
            })(index));

            rightDiv.appendChild(priceSpan);
            rightDiv.appendChild(removeBtn);
            li.appendChild(nameSpan);
            li.appendChild(rightDiv);
            selectedList.appendChild(li);
        });
    }

    // Update total price display
    totalPriceEl.textContent = "Total: " + formatPrice(getTotal());

    // Persist to localStorage
    saveCart();
}

// ── 5. Add item ─────────────────────────────────────────────

function addItem(name, price) {
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) { existing = cart[i]; break; }
    }

    if (existing) {
        existing.qty += 1;          // Increment quantity
    } else {
        cart.push({ name: name, price: price, qty: 1 });
    }

    renderCart();
}

// ── 6. Remove item ──────────────────────────────────────────

function removeItem(index) {
    if (cart[index].qty > 1) {
        cart[index].qty -= 1;       // Decrement first
    } else {
        cart.splice(index, 1);      // Fully remove when qty hits 0
    }
    renderCart();
}

// ── 7. Event listeners ──────────────────────────────────────

// Add-to-cart: attached to every product button
productButtons.forEach(function (btn) {
    btn.addEventListener("click", function (event) {
        // Use closest() so clicking the <i> icon still works
        var clickedBtn = event.target.closest("button");
        if (!clickedBtn) return;

        var name  = clickedBtn.getAttribute("data-name");
        var price = parseInt(clickedBtn.getAttribute("data-price"), 10);

        // Validate data attributes before modifying DOM
        if (!name || isNaN(price)) return;

        addItem(name, price);

        // Visual feedback: show "Added!" for 1.2 seconds
        var originalHTML = clickedBtn.innerHTML;
        clickedBtn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
        clickedBtn.disabled = true;
        setTimeout(function () {
            clickedBtn.innerHTML = originalHTML;
            clickedBtn.disabled = false;
        }, 1200);
    });
});

// Clear cart button
clearCartBtn.addEventListener("click", function () {
    cart = [];
    renderCart();
});

// ── 8. Initialise on page load ──────────────────────────────
renderCart();
