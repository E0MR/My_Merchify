import { useDispatch } from "react-redux";
import { triggerAlert } from "../store/Slices/alertSlice";
import { Button, Container, Pagination, Form } from "react-bootstrap";

function MyPagination({ totalPages, currentPage, setCurrentPage }) {
  const dispatch = useDispatch();
  let paginationItems = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      paginationItems.push(
        <Pagination.Item
          key={i}
          active={i === currentPage}
          onClick={() => setCurrentPage(i)}
          className="mx-1 custom-page-item"
        >
          {i}
        </Pagination.Item>,
      );
    }
  } else {
    if (currentPage <= 4) {
      for (let i = 1; i <= 5; i++) {
        paginationItems.push(
          <Pagination.Item
            key={i}
            active={i === currentPage}
            onClick={() => setCurrentPage(i)}
            className="mx-1 custom-page-item"
          >
            {i}
          </Pagination.Item>,
        );
      }
      paginationItems.push(
        <Pagination.Ellipsis
          key="end-ellipsis"
          disabled
          className="mx-1 custom-ellipsis"
        />,
      );
      paginationItems.push(
        <Pagination.Item
          key={totalPages}
          onClick={() => setCurrentPage(totalPages)}
          className="mx-1 custom-page-item"
        >
          {totalPages}
        </Pagination.Item>,
      );
    } else if (currentPage >= totalPages - 3) {
      paginationItems.push(
        <Pagination.Item
          key={1}
          onClick={() => setCurrentPage(1)}
          className="mx-1 custom-page-item"
        >
          1
        </Pagination.Item>,
      );
      paginationItems.push(
        <Pagination.Ellipsis
          key="start-ellipsis"
          disabled
          className="mx-1 custom-ellipsis"
        />,
      );
      for (let i = totalPages - 4; i <= totalPages; i++) {
        paginationItems.push(
          <Pagination.Item
            key={i}
            active={i === currentPage}
            onClick={() => setCurrentPage(i)}
            className="mx-1 custom-page-item"
          >
            {i}
          </Pagination.Item>,
        );
      }
    } else {
      paginationItems.push(
        <Pagination.Item
          key={1}
          onClick={() => setCurrentPage(1)}
          className="mx-1 custom-page-item"
        >
          1
        </Pagination.Item>,
      );
      paginationItems.push(
        <Pagination.Ellipsis
          key="start-ellipsis"
          disabled
          className="mx-1 custom-ellipsis"
        />,
      );

      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        paginationItems.push(
          <Pagination.Item
            key={i}
            active={i === currentPage}
            onClick={() => setCurrentPage(i)}
            className="mx-1 custom-page-item"
          >
            {i}
          </Pagination.Item>,
        );
      }

      paginationItems.push(
        <Pagination.Ellipsis
          key="end-ellipsis"
          disabled
          className="mx-1 custom-ellipsis"
        />,
      );
      paginationItems.push(
        <Pagination.Item
          key={totalPages}
          onClick={() => setCurrentPage(totalPages)}
          className="mx-1 custom-page-item"
        >
          {totalPages}
        </Pagination.Item>,
      );
    }
  }

  return (
    <Container className="my-4 p-0 pagination-container">
      {totalPages > 1 && (
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            const pageNum = parseInt(e.target.pageInput.value);
            if (pageNum >= 1 && pageNum <= totalPages) {
              setCurrentPage(pageNum);
              e.target.reset();
            } else {
              dispatch(
                triggerAlert({
                  message: `Please enter a valid page number between 1 and ${totalPages}`,
                  type: "warning",
                }),
              );
            }
          }}
          className="w-100"
        >
          <div className="d-flex flex-nowrap align-items-center justify-content-between w-100 m-0 gap-2">
            
            <div className="d-flex justify-content-start align-items-center flex-grow-1 flex-shrink-1" style={{ width: "150px" }}>
              <Form.Control
                type="number"
                name="pageInput"
                placeholder={`Page ${currentPage}/${totalPages}`}
                min="1"
                max={totalPages}
                className="premium-input text-center w-100"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-main)",
                  borderColor: "var(--bg-border)",
                }}
              />
            </div>

            <div className="d-flex align-items-center justify-content-center flex-grow-1">
              <Pagination className="mb-0 flex-nowrap align-items-center justify-content-center">
                <Pagination.Prev
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  className="me-1 me-md-2 nav-arrow-btn"
                />

                <div className="d-none d-md-flex align-items-center">
                  {paginationItems}
                </div>

                <span className="d-flex d-md-none responsive-page-indicator fw-medium px-2 text-nowrap" style={{ fontSize: "14px" }}>
                  {currentPage} / {totalPages}
                </span>

                <Pagination.Next
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  className="ms-1 ms-md-2 nav-arrow-btn"
                />
              </Pagination>
            </div>

            <div className="d-flex justify-content-end align-items-center flex-grow-1 flex-shrink-1" style={{ width: "150px" }}>
              <Button 
                type="submit" 
                className="fw-bold text-nowrap w-100"
              >
                Go
              </Button>
            </div>

          </div>
        </Form>
      )}
    </Container>
  );
}

export default MyPagination;