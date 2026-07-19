import { useEffect, useState } from "react";
import api from "../api/axios";

import { Container, Row, Col, Spinner, Form } from "react-bootstrap";

import ProductCard from "../components/ProductCard";
import MyPagination from "../components/MyPagination";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 22;

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Failed to load categories", err));
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    let url = `?limit=${limit}&skip=${(currentPage - 1) * limit}`;

    if (selectedCategory && !searchTerm) {
      url = `/category/${selectedCategory}?limit=${limit}&skip=${(currentPage - 1) * limit}`;
    } else if (searchTerm) {
      url = `/search?q=${searchTerm}&limit=${limit}&skip=${(currentPage - 1) * limit}`;
    }

    api
      .get(url)
      .then((response) => {
        setProducts(response.data.products);
        setTotalPages(Math.ceil(response.data.total / limit));
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to get products!");
        setLoading(false);
      });
  }, [currentPage, selectedCategory, searchTerm]);

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setSelectedCategory("");
    setCurrentPage(1);
  };

  if (loading && products.length === 0) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p className="loading mt-2">Loading products ...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="text-center my-5 text-danger">
        <h4>{error}</h4>
      </Container>
    );
  }

  return (
    <Container className="products-page mb-4">
      <h2 className="mb-4 text-center">Our Products</h2>

      <Row className="justify-content-between">
        <Col xs={6} md={6}>
          <Form.Control
            type="search"
            placeholder="Search . . ."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </Col>

        <Col xs={6} md={6}>
          <Form.Select value={selectedCategory} onChange={handleCategoryChange}>
            <option value="">Categories</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat.slug || cat}>
                {cat.name || cat}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      <MyPagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {loading && (
        <div className="text-center my-3">
          <Spinner animation="grow" size="sm" variant="primary" />
        </div>
      )}

      {products.length === 0 ? (
        <div className="text-center my-5 py-5 text-muted">
          No products found matching your criteria.
        </div>
      ) : (
        <ProductCard products={products} />
      )}
    </Container>
  );
}

export default Products;
