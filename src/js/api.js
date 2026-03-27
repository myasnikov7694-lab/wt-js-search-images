import axios from 'axios';

const API_KEY = 'ТУТ_ТВІЙ_КЛЮЧ'; // Заміни на свій реальний ключ!
const BASE_URL = 'https://pixabay.com/api/';

const apiService = {
  searchQuery: '',
  page: 1,
  PER_PAGE: 40,

  async fetchGallery() {
    const response = await axios.get(BASE_URL, {
      params: {
        key: API_KEY,
        q: this.searchQuery,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
        page: this.page,
        per_page: this.PER_PAGE,
      },
    });
    return response.data;
  },

  incrementPage() {
    this.page += 1;
  },
  resetPage() {
    this.page = 1;
  },
  setQuery(newQuery) {
    this.searchQuery = newQuery;
    this.resetPage();
  },
  getPage(currentPage) {
    this.page = currentPage;
  },
};

export default apiService;
