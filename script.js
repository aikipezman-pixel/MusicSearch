const albumsList = document.querySelector(".albums__list");

const searchInput = document.querySelector("#searchInput");

const sortSelect = document.querySelector("#sortSelect");

const filterArtist = document.querySelector("#filterArtist");

let albums = [];
let latestRequestId = 0;

function renderAlbums() {
    const selectedArtist = filterArtist.value;
    let displayedAlbums = albums;
        if (selectedArtist !== "all") {
            displayedAlbums = albums.filter((album) => album.artistName === selectedArtist);
        } 
    albumsList.innerHTML = '';
           displayedAlbums.map((album) => {
                    albumsList.innerHTML += `
                    <div class="album">
                        <img src="${album.artworkUrl100}" alt="${album.collectionName}">
                        <h3>${album.collectionName}</h3>
                        <p>${album.artistName}</p>
                    </div>
                    `;
                })
}

function sortAlbums() {
    const sortValue = sortSelect.value;
            if (sortValue === "artist") {
                albums.sort((a, b) => {
                return a.artistName.localeCompare(b.artistName);
            });
            }
            else if (sortValue === "title") {
                albums.sort((a, b) => {
                    return a.collectionName.localeCompare(b.collectionName);
                });
            }
            else if (sortValue === "release_date") {
                albums.sort((a, b) => {
                    return new Date(a.releaseDate).getTime()
                         - new Date(b.releaseDate).getTime();
                 });
                }}

function populateArtistFilter() {
    filterArtist.innerHTML = '<option value="all">All Artists</option>';
    const artistNames = albums.map((album) => {
        return album.artistName;
    });
    const uniqueArtists = [...new Set(artistNames)];
    const artistOptions = uniqueArtists.map((artist) => {
        return `<option value="${artist}">${artist}</option>`;
    }).join('');
    filterArtist.innerHTML += artistOptions;
}

searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value;
    latestRequestId = latestRequestId + 1;
    const requestId = latestRequestId;
        albums = [];
        populateArtistFilter();
        if (searchTerm.length === 0) {
        albumsList.innerHTML = '';
        return;
        }
    const url = `https://itunes.apple.com/search?term=${searchTerm}&entity=album&limit=6`;
    const skeletons = [1,2,3,4,5,6];
    const skeletonHTML = skeletons.map((item) => {
        return `
            <div class="album skeleton">
                <div class="skeleton-img"></div>
                <div class="skeleton-title"></div>
                <div class="skeleton-artist"></div>
            </div>
        `;
    }).join('');
    albumsList.innerHTML = skeletonHTML;
        fetch(url)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Unable to fetch albums");
                }  
                return response.json();
            })
            .then((results) => {
                if (requestId !== latestRequestId) {
                    return;
            }
                albums = results.results;
                albumsList.innerHTML = '';
                populateArtistFilter()
                if (albums.length === 0) {
                    albumsList.innerHTML = `<p class="no-results">No albums found. Please try again</p>`;
                    return;
                }
                sortAlbums();
                renderAlbums();
            })
            .catch((error) => {
                   if (requestId !== latestRequestId) {
                    return;
                    }
                albumsList.innerHTML = `<p class="no-results">Unable to load albums. Please try again </p>`;
                console.log(error);
            });
        });
        sortSelect.addEventListener("change", () => {
            if (albums.length === 0) {
                return;
        }
            sortAlbums();
            renderAlbums();
            })

filterArtist.addEventListener("change", () => {
    if (albums.length === 0) {
        return;
    }
    renderAlbums();
});
           
            

        