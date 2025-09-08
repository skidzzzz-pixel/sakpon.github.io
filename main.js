function loadAll() {
    loadProducts();
    loadCustomers();
    loadOrders();
    loadDeliveries();
}

function loadProducts() {
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200){
            var xml = this.responseXML;
            var x = xml.getElementsByTagName("product");
            var txt = "";
            for (var i = 0; i < x.length; i++) {
                var name = x[i].getElementsByTagName("name")[0].childNodes[0].nodeValue;
                var price = x[i].getElementsByTagName("price")[0].childNodes[0].nodeValue;
                txt += "ชื่อสินค้า: " + name + " | ราคา: " + price + " บาท<br>";
            }
            document.getElementById("products").innerHTML = txt;
        }
    };
    xmlhttp.open("GET", "product.xml", true);
    xmlhttp.send();
}

function loadCustomers() {
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200){
            var xml = this.responseXML;
            var x = xml.getElementsByTagName("customer");
            var txt = "";
            for (var i = 0; i < x.length; i++) {
                var name = x[i].getElementsByTagName("name")[0].childNodes[0].nodeValue;
                var email = x[i].getElementsByTagName("email")[0].childNodes[0].nodeValue;
                txt += "ชื่อลูกค้า: " + name + " | อีเมล: " + email + "<br>";
            }
            document.getElementById("customers").innerHTML = txt;
        }
    };
    xmlhttp.open("GET", "customer.xml", true);
    xmlhttp.send();
}

function loadOrders() {
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200){
            var xml = this.responseXML;
            var x = xml.getElementsByTagName("order");
            var txt = "";
            for (var i = 0; i < x.length; i++) {
                var id = x[i].getElementsByTagName("id")[0].childNodes[0].nodeValue;
                var product = x[i].getElementsByTagName("product_id")[0].childNodes[0].nodeValue;
                var quantity = x[i].getElementsByTagName("quantity")[0].childNodes[0].nodeValue;
                txt += "รหัสคำสั่งซื้อ: " + id + " | สินค้า: " + product + " | จำนวน: " + quantity + "<br>";
            }
            document.getElementById("orders").innerHTML = txt;
        }
    };
    xmlhttp.open("GET", "order.xml", true);
    xmlhttp.send();
}

function loadDeliveries() {
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200){
            var xml = this.responseXML;
            var x = xml.getElementsByTagName("delivery");
            var txt = "";
            for (var i = 0; i < x.length; i++) {
                var receiver = x[i].getElementsByTagName("receiver")[0].childNodes[0].nodeValue;
                var address = x[i].getElementsByTagName("address")[0].childNodes[0].nodeValue;
                var date = x[i].getElementsByTagName("date")[0].childNodes[0].nodeValue;
                txt += "ผู้รับ: " + receiver + " | ที่อยู่: " + address + " | วันที่จัดส่ง: " + date + "<br>";
            }
            document.getElementById("deliveries").innerHTML = txt;
        }
    };
    xmlhttp.open("GET", "delivery.xml", true);
    xmlhttp.send();
}
