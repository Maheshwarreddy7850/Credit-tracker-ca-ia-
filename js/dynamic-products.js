const products = [
    { name: "Eraze 1lt", price: 466.10 },
    { name: "Eraze 500ml", price: 241.53 },
    { name: "Eraze 1lt", price: 474.58 },
    { name: "Eraze 500ml", price: 245.76 },
    { name: "SUNPHATE T KG (ACEPHATE 75% SP)", price: 578.00 },
    { name: "SUNPHATE T 500GM (ACEPHATE 75% SP)", price: 296.00 },
    { name: "SUNRICE LTR (PRETILACHLOR 50% E.C.)", price: 376.00 },
    { name: "SUNRICE 500ML (PRETILACHLOR 50% E.C.)", price: 196.00 },
    { name: "SUNCHLOR 50EC 250ML (CHLORPYRIPHOS 50% E.C.)", price: 143.00 },
    { name: "SUNPHATE T KG (ACEPHATE 75% SP)", price: 578.00 },
    { name: "SUNPHATE T 500GM (ACEPHATE 75% SP)", price: 296.00 },
    { name: "SCOT-SOIL (MG) 1 KG", price: 98.00 },
    { name: "SCOT-SOIL (MG) 5 KGs", price: 418.00 },
    { name: "Rifit Plus 600ml", price: 355.93 },
    { name: "POTENT-250ml (Biostimulant)", price: 475.00 },
    { name: "POTENT-500ml (Biostimulant)", price: 950.00 },
    { name: "IPL - Urea - IMP(Granular)", price: 266.50 },
    { name: "BERLIN 10*1000ML", price: 450.00 },
    { name: "BERLIN 20*500ML", price: 245.00 },
    { name: "VIVAZEN 50*100ML", price: 250.00 },
    { name: "SHINE 6*4KG", price: 450.00 },
    { name: "HUMIC-Z 10*1000ML", price: 150.00 },
    { name: "HUMIC-Z 20*500ML", price: 85.00 },
    { name: "CARGO-1lt", price: 500.00 },
    { name: "Neem Plus 1000 ml", price: 600.00 },
    { name: "Neens plis 500ml", price: 300.00 },
    { name: "KISAN 250 GRMS", price: 285.00 },
    { name: "STROM 1lt", price: 620.00 },
    { name: "STROM 500ML", price: 320.00 },
    { name: "SUNCHLOR 50EC LTR (CHLORPYRIPHOS 50% E.C.)", price: 532.00 },
    { name: "SUNCHLOR 50EC 500ML (CHLORPYRIPHOS 50% E.C.)", price: 275.00 },
    { name: "SAFFA 500GM (CARBENDAZIM 12%+ MANCOZEB 63% W.P)", price: 227.00 },
    { name: "SAFFA 250GM (CARBENDAZIM 12%+ MANCOZEB 63% W.P)", price: 116.35 },
    { name: "NUTRI AG-KG (BORAN 20%)", price: 311.00 },
    { name: "AEGIS MAG-100 25KG (MAGNESIUM SULPHATE 9.5%)", price: 819.00 },
    { name: "SMOOTH 10 X 1000 GMS (CARBENDAZIM 12% + MANCOZEB 63% WP)", price: 465.00 },
    { name: "SMOOTH 20 X 500 GMS (CARBENDAZIM 12% + MANCOZEB 63% WP)", price: 243.00 },
    { name: "SYNGOLD 50 X 50 ML (Bispyribac Sodium 10% w/v SC)", price: 75.00 },
    { name: "RIFIT 50EC 500ML", price: 322.03 },
    { name: "SYNBAN 10 x 1000 ML (CHLOROPYRI PHOS 50% EC)", price: 237.50 },
    { name: "VIVASYN 10 X 1 LT (PENOXSULAM 1.02% +CYHALOFOP-BUTYL5.1% OD)", price: 190.00 },
    { name: "POTENT-250ml", price: 475.00 },
    { name: "MTU 1010 25KG SAVANNA", price: 1320.00 },
    { name: "TO-1010 30kg", price: 950.00 },
    { name: "Kum- 118 30kg", price: 950.00 },
    { name: "MON-1290 30kg", price: 950.00 },
    { name: "RNR. 15048 25kg", price: 900.00 },
    { name: "POPPY 25kg", price: 950.00 },
    { name: "JAISRIROM golf", price: 950.00 },
    { name: "Sampada(lp-0) 10kg", price: 1080.00 },
    { name: "IM.PADDY-BHAVYA 10KG", price: 1000.00 },
    { name: "PADDY CPV 501 10kg", price: 850.00 },
    { name: "Paddy Deco 15048-10kg", price: 95.00 },
    { name: "Paddy KNM-1638 TIL", price: 93.00 },
    { name: "Paddy MTU-1010 CH", price: 38.40 },
    { name: "Paddy RNR-15048 CH", price: 43.00 },
    { name: "Paddy KNM-118 CN", price: 38.40 },
    { name: "NP 9153 PUSHKAL PDY(D) 10KG", price: 900.00 },
    { name: "Paddy Deco Aman - 10kg", price: 95.00 },
    { name: "Paddy-Deco Bali-33-10kg", price: 88.00 },
    { name: "Paddy Deco-101-10kgs", price: 95.00 },
    { name: "Paddy Deco Balagam-35-10kg", price: 81.00 },
    { name: "Paddy KoNm-1638 TIL", price: 43.00 },
    { name: "Paddy KNM, 118", price: 38.40 },
    { name: "padaly RNA-15042", price: 43.00 },
    { name: "Paddy Mauri", price: 38.43 },
    { name: "Paddy Deco - 101 10kgs", price: 95.00 },
    { name: "Paddy Deco Aman 10kg", price: 95.00 },
    { name: "OPERA GOLD-50MLX60", price: 89.00 },
    { name: "VIJAYA-1LTRX12", price: 999.00 },
    { name: "TEMBO-115MLX8", price: 766.00 },
    { name: "Calaris Xtra 1400ml (6x1400ml)", price: 1313.56 },
    { name: "Kam- 118", price: 950.00 },
    { name: "KNR-15048", price: 900.00 },
    { name: "IM.PADDY-NANDA-10KG", price: 950.00 },
    { name: "RED GRAM-SANDESH-1KG", price: 300.00 },
    { name: "30 GX 205 3kg", price: 1200.00 },
    { name: "HY PADDY 3kg", price: 1200.00 },
    { name: "SPIC -Urea ING(Prilled)", price: 266.50 },
    { name: "GROMOR 28-28-0 50 KG", price: 1542.86 },
    { name: "GROMOR 20-20-0-13 50 KG", price: 1176.19 },
    { name: "NAVRATNA 20 20 013 50 KG", price: 1171.43 },
    { name: "RCF151515 50 KG", price: 1342.86 },
    { name: "IPL MOP 50 KG", price: 1390.48 },
    { name: "GUJARAT AS 50 KG", price: 800.00 },
    { name: "S.S.P Spic 50kg", price: 550.00 },
    { name: "Keerth Sweet Spic", price: 5500.00 },
    { name: "SPIC 10.26.26 50 KG", price: 1695.24 }
];

function getSelectedProductsData() {
    const selectedProducts = [];
    const productCheckboxes = document.querySelectorAll('#products-table-body .product-checkbox:checked');

    productCheckboxes.forEach(checkbox => {
        const row = checkbox.closest('tr');
        const name = row.dataset.productName;
        const price = parseFloat(row.dataset.productPrice);
        const quantity = parseInt(row.querySelector('.product-quantity').value, 10);

        if (quantity > 0) {
            selectedProducts.push({
                name,
                price,
                quantity,
                amount: price * quantity
            });
        }
    });

    return selectedProducts;
}

function clearProductSelections() {
    const productCheckboxes = document.querySelectorAll('#products-table-body .product-checkbox');
    const quantityInputs = document.querySelectorAll('#products-table-body .product-quantity');

    productCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    quantityInputs.forEach(input => {
        input.value = '1';
        input.disabled = true;
    });

    document.getElementById('grand-total').value = '0.00';
}
