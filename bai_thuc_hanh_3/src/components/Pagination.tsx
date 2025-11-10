// src/components/Pagination.tsx

import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, setCurrentPage }) => {
  // Không hiển thị phân trang nếu chỉ có 1 trang hoặc ít hơn
  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center items-center mt-6" style={{gap: '0.5rem'}}>
      {/* Nút Previous */}
      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="btn btn-ghost"
      >
        &larr; Previous
      </button>

      {/* Hiển thị số trang */}
      {pageNumbers.map(number => (
        <button
          key={number}
          onClick={() => setCurrentPage(number)}
          className={number === currentPage ? 'btn btn-primary' : 'btn btn-ghost'}
        >
          {number}
        </button>
      ))}

      {/* Nút Next */}
      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="btn btn-ghost"
      >
        Next &rarr;
      </button>
    </div>
  );
};

export default Pagination;