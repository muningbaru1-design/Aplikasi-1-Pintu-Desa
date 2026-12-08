/* =========================================================
   SIDEBAR APLIKASI 1 PINTU
   DESA MUNING BARU
   ========================================================= */


/* =========================================================
   KONFIGURASI SIDEBAR
   Isi bagian link sesuai halaman yang sudah ada
   ========================================================= */

const SIDEBAR_DATA = [

    {
        id: "administrasi",
        nama: "Buku Administrasi Desa",
        icon: "bi-book-fill",

        submenu: [

            {
                nama: "Kependudukan",
                icon: "bi-people",
                link: "pages/menu.html?kategori=penduduk"
            },

            {
                nama: "Pembangunan",
                icon: "bi-building",
                link: "pages/menu.html?kategori=pembangunan"
            },

            {
                nama: "Umum",
                icon: "bi-folder",
                link: "pages/menu.html?kategori=umum"
            },

            {
                nama: "Keuangan",
                icon: "bi-cash-stack",
                link: "pages/menu.html?kategori=keuangan"
            }

        ]
    },


    {
        id: "penduduk",
        nama: "Penduduk",
        icon: "bi-people-fill",

        submenu: [

            {
                nama: "Jumlah Penduduk",
                icon: "bi-person-lines-fill",
                link: "#"
            },

            {
                nama: "Prodeskel",
                icon: "bi-bar-chart",
                link: "https://prodeskel.binapemdes.kemendagri.go.id/mpublik/"
            }

        ]
    },


    {
        id: "kewilayahan",
        nama: "Kewilayahan",
        icon: "bi-map-fill",

        submenu: [

            {
                nama: "Data Rumah",
                icon: "bi-house-fill",
                link:"pages/rumah.html"
            },

            {
                nama: "Peta Desa",
                icon: "bi-geo-alt-fill",
                link:"pages/peta.html"
            }

        ]
    },


    {
        id: "kesehatan",
        nama: "Kesehatan",
        icon: "bi-heart-pulse-fill",

        submenu: [

            {
                nama: "Posyandu",
                icon: "bi-heart-pulse",
                link: "pages/laporan-kader.html"
            },

            {
                nama: "SIP Bumilnya",
                icon: "bi-person-heart",
                link: "https://muningbaru1-design.github.io/sipbumil-muningbaru/"
            }

        ]
    },


    {
        id: "bantuan",
        nama: "Bantuan Sosial",
        icon: "bi-hand-thumbs-up-fill",

        submenu: [

            {
                nama: "Usulan ke Puskesos",
                icon: "bi-file-earmark-plus",
                link: "https://docs.google.com/forms/d/e/1FAIpQLSfUwsKc4zKw9w_fuB5LQWpTySfxfKGQp1If9U6mZm1ZUYSVLw/viewform"
            },

            {
                nama: "Data Penerima Bansos",
                icon: "bi-person-check-fill",
                link: "pages/bansos.html"
            }

        ]
    },


    {
        id: "rapat",
        nama: "Rapat / Musdes",
        icon: "bi-people-fill",

        submenu: [

            {
                nama: "Catat Rapat",
                icon: "bi-pencil-square",
                link:"pages/spj-rapat.html"
            },

            {
                nama: "Kumpulan Undangan",
                icon: "bi-envelope-fill",
                link:"pages/undangan.html"
            }

        ]
    },


    {
        id: "perencanaan",
        nama: "Perencanaan & Pelaporan",
        icon: "bi-bar-chart-line-fill",

        submenu: [

            {
                nama: "Capaian RPJMDes",
                icon: "bi-bar-chart-line-fill",
                link: "pages/rpjmdes.html"
            },

            {
                nama: "Capaian RPJMDes Rinci",
                icon: "bi-bar-chart-line",
                link: "pages/rpjmdes-v2.html"
            },

            {
                nama: "Upload SPJ",
                icon: "bi-cloud-arrow-up-fill",
                link:"pages/upload-spj.html"
            }

        ]
    },


    {
        id: "pemerintahan",
        nama: "Pemerintahan Desa",
        icon: "bi-bank2",

        submenu: [

            {
                nama: "Produk Hukum Desa",
                icon: "bi-bank2",
                link:"pages/menu.html?kategori=produkhukum"
            },

            {
                nama: "Lembaga dan Kelompok Desa",
                icon: "bi-people-fill",
                link:"pages/lembaga-desa.html"
            }

        ]
    },


    {
        id: "keuangan",
        nama: "Keuangan Desa",
        icon: "bi-cash-stack",

        submenu: [

            {
                nama: "Catat PADes",
                icon: "bi-cash-coin",
                link: "pages/pades.html"
            },

            {
                nama: "Catat Pendapatan BUMDes",
                icon: "bi-bank",
                link:"pages/bumdes.html"
            },

            {
                nama: "Tanda Terima Gaji",
                icon: "bi-receipt",
                link: "pages/tanda-terima-gaji.html"
            }

        ]
    },


    {
        id: "media",
        nama: "Media Sosial",
        icon: "bi-globe2",

        submenu: [

            {
                nama: "Website Desa 1",
                icon: "bi-globe2",
                link: "	https://6306072001.website.desa.id"
            },

            {
                nama: "Website Desa 2",
                icon: "bi-globe2",
                link: "https://muningbaru1.blogspot.com/"
            },

            {
                nama: "Tiktok",
                icon: "bi-tiktok",
                link: "https://www.tiktok.com/@bumdessms27?_r=1&_t=ZS-9BSixGay1nI"
            },

            {
                nama: "Instagram Desa",
                icon: "bi-instagram",
                link: "https://www.instagram.com/p/C9JZTqBS63p/?igsh=MW12cTRlMzlwODdsOA=="
            },

             {
                nama: "facebook Desa",
                icon: "bi-facebook",
                link: "https://www.facebook.com/Muningbarumb?mibextid=ZbWKwL"
            },

        ]
    }

];


/* =========================================================
   MEMBUAT SIDEBAR
   ========================================================= */

function buatSidebar() {


    /* -----------------------------------------
       CEK APAKAH SIDEBAR SUDAH ADA
    ----------------------------------------- */

    let sidebar =
        document.getElementById(
            "sidebarAplikasi"
        );


    /* -----------------------------------------
       JIKA BELUM ADA, BUAT
    ----------------------------------------- */

    if (!sidebar) {

        sidebar =
            document.createElement(
                "aside"
            );

        sidebar.id =
            "sidebarAplikasi";


        document.body.appendChild(
            sidebar
        );

    }


    /* -----------------------------------------
       ISI SIDEBAR
    ----------------------------------------- */

    sidebar.innerHTML = `

        <div class="sidebar-logo">

            <img src="assets/logo/logo-aplikasi-1-pintu.png" class="sidebar-logo-img">

        </div>


        <div class="sidebar-title">

            <h2>
                Aplikasi 1 Pintu
            </h2>

            <p>
                Desa Muning Baru
            </p>

            <small>
                Kecamatan Daha Selatan
            </small>

        </div>


        <div
            class="sidebar-menu"
            id="sidebarMenuList">

        </div>

    `;


    const menuContainer =
        document.getElementById(
            "sidebarMenuList"
        );


    /* -----------------------------------------
       BUAT MENU
    ----------------------------------------- */

    SIDEBAR_DATA.forEach(
        function(kategori) {


            const wrapper =
                document.createElement(
                    "div"
                );


            wrapper.className =
                "sidebar-group";


            /* --------------------------------
               HEADER KATEGORI
            -------------------------------- */

            const header =
                document.createElement(
                    "button"
                );


            header.className =
                "sidebar-group-header";


            header.innerHTML = `

                <span>

                    <i
                        class="bi ${kategori.icon}">
                    </i>

                    ${kategori.nama}

                </span>

                <i
                    class="bi bi-chevron-down sidebar-arrow">
                </i>

            `;


            /* --------------------------------
               SUBMENU
            -------------------------------- */

            const submenu =
                document.createElement(
                    "div"
                );


            submenu.className =
                "sidebar-submenu";


            kategori.submenu.forEach(
                function(item) {


                    const link =
                        document.createElement(
                            "a"
                        );


                    link.className =
                        "sidebar-link";


                    link.href =
                        item.link;


                    link.innerHTML = `

                        <i
                            class="bi ${item.icon}">
                        </i>

                        <span>
                            ${item.nama}
                        </span>

                    `;


                    submenu.appendChild(
                        link
                    );

                }
            );


            /* --------------------------------
               BUKA / TUTUP SUBMENU
            -------------------------------- */

            header.addEventListener(
                "click",
                function() {


                    wrapper.classList.toggle(
                        "open"
                    );


                    submenu.classList.toggle(
                        "show"
                    );

                }
            );


            wrapper.appendChild(
                header
            );


            wrapper.appendChild(
                submenu
            );


            menuContainer.appendChild(
                wrapper
            );

        }
    );

}


/* =========================================================
   JALANKAN SIDEBAR
   ========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        buatSidebar
    );

} else {

    buatSidebar();

}
