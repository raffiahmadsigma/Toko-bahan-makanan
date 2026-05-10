// ======================
// CLASS BARANG
// ======================

class Barang{

  constructor(nama,harga){

    if(harga < 0){

      throw new Error(
        "Harga tidak boleh negatif"
      );

    }

    this.nama = nama;
    this.harga = harga;

  }

}

// ======================
// CLASS TRANSAKSI
// ======================

class Transaksi{

  constructor(){

    this.daftarBarang = [];

  }

  tambahBarang(barang,jumlah){

    if(jumlah <= 0){

      throw new Error(
        "Jumlah tidak boleh negatif"
      );

    }

    this.daftarBarang.push({
      barang,
      jumlah
    });

  }

  hitungTotal(){

    let total = 0;

    this.daftarBarang.forEach(item => {

      total +=
      item.barang.harga *
      item.jumlah;

    });

    return total;

  }

}

const transaksi =
new Transaksi();

// ======================
// TAMBAH BARANG
// ======================

function tambahBarang(){

  try{

    const nama =
    document.getElementById("nama").value;

    const harga =
    parseInt(
      document.getElementById("harga").value
    );

    const jumlah =
    parseInt(
      document.getElementById("jumlah").value
    );

    if(
      nama === "" ||
      isNaN(harga) ||
      isNaN(jumlah)
    ){

      alert(
        "Semua input wajib diisi"
      );

      return;

    }

    const barang =
    new Barang(nama,harga);

    transaksi.tambahBarang(
      barang,
      jumlah
    );

    renderTable();

    document.getElementById("nama").value="";
    document.getElementById("harga").value="";
    document.getElementById("jumlah").value="";

  }

  catch(error){

    alert(error.message);

  }

}

// ======================
// RENDER TABLE
// ======================

function renderTable(){

  const tbody =
  document.getElementById("tbody");

  tbody.innerHTML = "";

  transaksi.daftarBarang.forEach((item,index)=>{

    tbody.innerHTML += `
      <tr>

        <td>
          ${item.barang.nama}
        </td>

        <td>
          Rp${item.barang.harga.toLocaleString()}
        </td>

        <td>
          ${item.jumlah}
        </td>

        <td>
          Rp${(
            item.barang.harga *
            item.jumlah
          ).toLocaleString()}
        </td>

        <td>

          <button
          class="delete-btn"
          onclick="hapusBarang(${index})">

            <i class="fa-solid fa-trash"></i>

          </button>

        </td>

      </tr>
    `;

  });

  document.getElementById("total")
  .innerHTML =

  `Rp${transaksi
  .hitungTotal()
  .toLocaleString()}`;

}

// ======================
// HAPUS BARANG
// ======================

function hapusBarang(index){

  transaksi.daftarBarang.splice(index,1);

  renderTable();

}

// ======================
// RESET KERANJANG
// ======================

function resetKeranjang(){

  transaksi.daftarBarang = [];

  renderTable();

}

// ======================
// BUKA STRUK
// ======================

function bukaStruk(){

  if(
    transaksi.daftarBarang.length === 0
  ){

    alert(
      "Keranjang masih kosong!"
    );

    return;

  }

  let items = "";

  transaksi.daftarBarang.forEach(item => {

    items += `

      <div class="receipt-line">

        <span>
          ${item.barang.nama}
          x${item.jumlah}
        </span>

        <span>
          Rp${(
            item.barang.harga *
            item.jumlah
          ).toLocaleString()}
        </span>

      </div>

    `;

  });

  document.getElementById(
    "receiptItems"
  ).innerHTML = items;

  document.getElementById(
    "receiptTotal"
  ).innerHTML =

  `Rp${transaksi
  .hitungTotal()
  .toLocaleString()}`;

  document.getElementById(
    "modal"
  ).style.display = "flex";

}

// ======================
// TUTUP MODAL
// ======================

function tutupModal(){

  document.getElementById(
    "modal"
  ).style.display = "none";

}

// ======================
// DATE TIME
// ======================

function updateDateTime(){

  const now = new Date();

  document.getElementById(
    "datetime"
  ).innerHTML =

  `<i class="fa-solid fa-calendar-days"></i>
  ${now.toLocaleString("id-ID")}`;

}

setInterval(updateDateTime,1000);

updateDateTime();