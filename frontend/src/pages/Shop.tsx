import { Footer } from "../components/ui/Footer";
import { ProductCard } from "../components/ui/ProductCard";
import { Features } from "../components/ui/Features";
import { ChevronRight, Filter, Grid3X3, List, LayoutGrid } from "lucide-react";
import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { Product } from "../types";

export default function Shop() {
  const location = useLocation()

  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState<Product[]>([]);
  const [itemsPerPage, setItemsPerPage] = useState(16);
  const [totalProducts, setTotalProducts] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    category: "",
    hasDiscount: false,
    isNew: false,
  });
  const [isCategoryView, setIsCategoryView] = useState(false); // Para detectar visualização de categoria específica

  function getCategoryIdFromQuery() {
    const params = new URLSearchParams(location.search);
    const categoryId = params.get("categoryId");
    console.log("CategoryId from URL:", categoryId);
    return categoryId || "";
  }

  useEffect(() => {
    const categoryId = getCategoryIdFromQuery();
    console.log("Setting filter to:", categoryId);
    setFilter(categoryId);
    setPage(1);
    
    // Se veio de uma categoria específica, configurar para mostrar apenas 7 produtos
    if (categoryId && categoryId !== "") {
      setIsCategoryView(true);
      setItemsPerPage(7);
      setActiveFilters(prev => ({
        ...prev,
        category: categoryId
      }));
    } else {
      setIsCategoryView(false);
      setItemsPerPage(16);
      setActiveFilters(prev => ({
        ...prev,
        category: ""
      }));
    }
  }, [location.search]);

  // Função para puxar do backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const categoryId = filter ? parseInt(filter) : undefined;
        console.log("Fetching products with categoryId:", categoryId);
        console.log("API URL:", (import.meta as any).env.VITE_API_URL);
        
        const response = await getProducts(page, itemsPerPage, categoryId);
        console.log("Products fetched:", response);
        console.log("Number of products:", response.products.length);
        
        setProducts(response.products);
        setTotalProducts(response.total);
      } catch (error) {
        console.error("Erro ao buscar produtos:", error);
        console.error("Error details:", error);
        setProducts([]);
        setTotalProducts(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [filter, page, itemsPerPage]);

  // Função para ordenar produtos
  const sortProducts = (products: Product[], sortType: string) => {
    const sortedProducts = [...products];
    
    switch (sortType) {
      case "new-first":
        return sortedProducts.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return 0;
        });
      
      case "price-low-high":
        return sortedProducts.sort((a, b) => Number(a.price) - Number(b.price));
      
      case "price-high-low":
        return sortedProducts.sort((a, b) => Number(b.price) - Number(a.price));
      
      case "name-a-z":
        return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
      
      case "name-z-a":
        return sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
      
      case "discount":
        return sortedProducts.sort((a, b) => {
          const aHasDiscount = a.discountText ? 1 : 0;
          const bHasDiscount = b.discountText ? 1 : 0;
          return bHasDiscount - aHasDiscount;
        });
      
      default:
        return sortedProducts;
    }
  };

  // Aplicar ordenação aos produtos
  const sortedProducts = sortProducts(products, sortBy);

  // Função para filtrar produtos
  const filterProducts = (products: Product[]) => {
    let filtered = [...products];
    
    // Filtro por categoria
    if (activeFilters.category && activeFilters.category !== "") {
      filtered = filtered.filter(product => 
        product.categoryId === parseInt(activeFilters.category)
      );
    }
    
    // Filtro por desconto
    if (activeFilters.hasDiscount) {
      filtered = filtered.filter(product => 
        product.discountText && product.discountText !== ""
      );
    }
    
    // Filtro por produtos novos
    if (activeFilters.isNew) {
      filtered = filtered.filter(product => product.isNew === true);
    }
    
    return filtered;
  };

  // Aplicar filtros aos produtos ordenados
  const filteredProducts = filterProducts(sortedProducts);

  // Função para limpar filtros
  const clearFilters = () => {
    setActiveFilters({
      category: "",
      hasDiscount: false,
      isNew: false,
    });
    setFilter("");
  };

  // Função para aplicar filtro de categoria
  const handleCategoryFilter = (categoryId: string) => {
    setActiveFilters(prev => ({
      ...prev,
      category: categoryId
    }));
    setFilter(categoryId);
    setPage(1);
  };

  const productList = products.map((product) => ({
    ...product,
    id: product.id.toString(), // Convertendo para string
    image: product.images[0], // Usando a primeira imagem
    originalPrice: product.oldPrice, // Mapeando oldPrice para originalPrice
    badge: product.discountText
      ? { type: "discount" as const, text: product.discountText }
      : product.isNew
      ? { type: "new" as const, text: "New" }
      : undefined,
  }));

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative w-full h-[316px]">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/4f5914a6f44706d915243021223cc572d62ac923?width=2880"
          alt="Shop Banner"
          className="w-full h-full object-cover"
          style={{ filter: "blur(3px)" }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="font-poppins text-[48px] font-medium text-black mb-[12px]">
            {isCategoryView 
              ? `${activeFilters.category === "1" ? "Dining" : activeFilters.category === "2" ? "Living" : activeFilters.category === "3" ? "Bedroom" : "Category"} Products`
              : "Shop"
            }
          </h1>
          <div className="flex items-center gap-[6px]">
            <span className="font-poppins text-[16px] font-medium text-black">
              Home
            </span>
            <ChevronRight size={20} className="text-black" />
            <span className="font-poppins text-[16px] font-light text-black">
              {isCategoryView 
                ? `${activeFilters.category === "1" ? "Dining" : activeFilters.category === "2" ? "Living" : activeFilters.category === "3" ? "Bedroom" : "Category"}`
                : "Shop"
              }
            </span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="w-full h-[100px] bg-furniro-beige">
        <div className="max-w-[1440px] mx-auto px-[98px] h-full flex items-center justify-between">
          {/* Filter Controls */}
          <div className="flex items-center gap-[32px]">
            <div className="flex items-center gap-[12px]">
              <Filter size={25} className="text-black" />
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="font-poppins text-[20px] text-black hover:text-furniro-primary transition-colors"
              >
                Filter
              </button>
            </div>
            <Grid3X3 size={28} className="text-black cursor-pointer" />
            <List size={24} className="text-black cursor-pointer" />
            <div className="w-[1px] h-[37px] bg-furniro-gray-4"></div>
            <span className="font-poppins text-[16px] text-black">
              Showing {((page - 1) * itemsPerPage) + 1}–{Math.min(page * itemsPerPage, Math.max(filteredProducts.length, totalProducts))} of {Math.max(filteredProducts.length, totalProducts)} results
            </span>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-[32px]">
            <div className="flex items-center gap-[17px]">
              <span className="font-poppins text-[20px] text-black">Show</span>
              <select 
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setPage(1); // Reset para página 1 quando mudar quantidade
                }}
                className="w-[55px] h-[55px] bg-white border-0 flex items-center justify-center font-poppins text-[20px] text-furniro-gray-4 cursor-pointer"
              >
                <option value={16}>16</option>
                <option value={4}>4</option>
                <option value={8}>8</option>
                <option value={32}>32</option>
              </select>
            </div>
            <div className="flex items-center gap-[17px]">
              <span className="font-poppins text-[20px] text-black">
                Sort by
              </span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-[188px] h-[55px] bg-white border-0 px-4 font-poppins text-[16px] text-furniro-gray-4 cursor-pointer"
              >
                <option value="default">Default</option>
                <option value="new-first">New Products First</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="name-a-z">Name: A to Z</option>
                <option value="name-z-a">Name: Z to A</option>
                <option value="discount">With Discount</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Panel */}
      {showFilters && (
        <section className="w-full bg-white border-b border-furniro-gray-4 py-6">
          <div className="max-w-[1440px] mx-auto px-[98px]">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h3 className="font-poppins text-[24px] font-semibold text-black">Filters</h3>
                <button 
                  onClick={clearFilters}
                  className="font-poppins text-[16px] text-furniro-primary hover:underline"
                >
                  Clear All
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Filter by Category */}
                <div className="space-y-3">
                  <h4 className="font-poppins text-[18px] font-medium text-black">Category</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value=""
                        checked={activeFilters.category === ""}
                        onChange={(e) => handleCategoryFilter(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="font-poppins text-[16px] text-furniro-gray-4">All Categories</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value="1"
                        checked={activeFilters.category === "1"}
                        onChange={(e) => handleCategoryFilter(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="font-poppins text-[16px] text-furniro-gray-4">Dining</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value="2"
                        checked={activeFilters.category === "2"}
                        onChange={(e) => handleCategoryFilter(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="font-poppins text-[16px] text-furniro-gray-4">Living</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value="3"
                        checked={activeFilters.category === "3"}
                        onChange={(e) => handleCategoryFilter(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="font-poppins text-[16px] text-furniro-gray-4">Bedroom</span>
                    </label>
                  </div>
                </div>

                {/* Filter by Discount */}
                <div className="space-y-3">
                  <h4 className="font-poppins text-[18px] font-medium text-black">Special Offers</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeFilters.hasDiscount}
                        onChange={(e) => setActiveFilters(prev => ({
                          ...prev,
                          hasDiscount: e.target.checked
                        }))}
                        className="w-4 h-4"
                      />
                      <span className="font-poppins text-[16px] text-furniro-gray-4">Products with Discount</span>
                    </label>
                  </div>
                </div>

                {/* Filter by New */}
                <div className="space-y-3">
                  <h4 className="font-poppins text-[18px] font-medium text-black">Product Status</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeFilters.isNew}
                        onChange={(e) => setActiveFilters(prev => ({
                          ...prev,
                          isNew: e.target.checked
                        }))}
                        className="w-4 h-4"
                      />
                      <span className="font-poppins text-[16px] text-furniro-gray-4">New Products</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Active Filters Display */}
              {(activeFilters.category || activeFilters.hasDiscount || activeFilters.isNew) && (
                <div className="flex items-center gap-4 pt-4 border-t border-furniro-gray-4">
                  <span className="font-poppins text-[16px] text-black">Active filters:</span>
                  <div className="flex gap-2">
                    {activeFilters.category && (
                      <span className="bg-furniro-primary text-white px-3 py-1 rounded-full text-sm">
                        Category: {activeFilters.category === "1" ? "Dining" : activeFilters.category === "2" ? "Living" : "Bedroom"}
                      </span>
                    )}
                    {activeFilters.hasDiscount && (
                      <span className="bg-furniro-primary text-white px-3 py-1 rounded-full text-sm">
                        With Discount
                      </span>
                    )}
                    {activeFilters.isNew && (
                      <span className="bg-furniro-primary text-white px-3 py-1 rounded-full text-sm">
                        New Products
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Products Grid */}
      <section className="py-[64px] px-[99px]">
        <div className="grid grid-cols-4 gap-[32px] mb-[38px]">
          {isLoading ? (
            <div className="col-span-4 text-center">Carregando produtos...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="col-span-4 text-center">Nenhum produto encontrado com os filtros aplicados</div>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                id={product.id.toString()}
                name={product.name}
                description={product.description}
                price={product.price}
                originalPrice={product.oldPrice}
                image={product.images && product.images.length > 0 ? product.images[0] : undefined}
                images={product.images}
                discountText={product.discountText}
                isNew={product.isNew}
                badge={product.discountText 
                  ? { type: "discount" as const, text: product.discountText }
                  : product.isNew 
                  ? { type: "new" as const, text: "New" }
                  : undefined
                }
              />
            ))
          )}
        </div>

        {/* Category View - Show All Button */}
        {isCategoryView && (
          <div className="flex justify-center mt-8">
            <Link 
              to="/shop"
              className="bg-furniro-primary text-white px-8 py-3 rounded-lg font-poppins text-[16px] hover:bg-opacity-90 transition-colors"
            >
              Ver Todos os Produtos
            </Link>
          </div>
        )}

        {/* Pagination - Only show if not category view */}
        {!isCategoryView && (
          <div className="flex justify-center items-center gap-[38px] pt-[30px]">
            {/* Página 1 - sempre visível */}
            <div 
              className={`w-[60px] h-[60px] rounded-[10px] flex items-center justify-center cursor-pointer transition-colors ${
                page === 1 ? 'bg-furniro-primary' : 'bg-furniro-beige hover:bg-furniro-primary hover:text-white'
              }`}
              onClick={() => setPage(1)}
            >
              <span className={`font-poppins text-[20px] ${page === 1 ? 'text-white' : 'text-black'}`}>1</span>
            </div>
            
            {/* Página 2 - sempre visível */}
            <div 
              className={`w-[60px] h-[60px] rounded-[10px] flex items-center justify-center cursor-pointer transition-colors ${
                page === 2 ? 'bg-furniro-primary' : 'bg-furniro-beige hover:bg-furniro-primary hover:text-white'
              }`}
              onClick={() => setPage(2)}
            >
              <span className={`font-poppins text-[20px] ${page === 2 ? 'text-white' : 'text-black'}`}>2</span>
            </div>
            
            {/* Página 3 - sempre visível */}
            <div 
              className={`w-[60px] h-[60px] rounded-[10px] flex items-center justify-center cursor-pointer transition-colors ${
                page === 3 ? 'bg-furniro-primary' : 'bg-furniro-beige hover:bg-furniro-primary hover:text-white'
              }`}
              onClick={() => setPage(3)}
            >
              <span className={`font-poppins text-[20px] ${page === 3 ? 'text-white' : 'text-black'}`}>3</span>
            </div>
            
            {/* Botão Next - sempre visível */}
            <div 
              className="w-[98px] h-[60px] bg-furniro-beige rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-furniro-primary hover:text-white transition-colors"
              onClick={() => setPage(page + 1)}
            >
              <span className="font-poppins text-[20px] font-light text-black">
                Next
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Features Section */}
      <Features />

      <Footer />
    </div>
  );
}
