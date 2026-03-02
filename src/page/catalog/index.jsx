import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import './style.scss'
import { requestsService } from '../../api/mockapi'

const Catalog = () => {
  const navigate = useNavigate()
  const { categoryId } = useParams()
  const [parentCategory, setParentCategory] = useState(null)

  // Fetch categories
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => requestsService.getCategories()
  })

  // Fetch products if showing all products (no category)
  const { data: products = {} } = useQuery({
    queryKey: ['products', 'all'],
    queryFn: () => requestsService.getProducts({ limit: 100 }),
    enabled: !categoryId
  })

  useEffect(() => {
    if (categoryId && categories.length > 0) {
      const parent = categories.find(c => c.id === parseInt(categoryId))
      setParentCategory(parent)
    }
  }, [categoryId, categories])

  if (isLoading) {
    return <div className="loading">Загрузка...</div>
  }

  // Get categories to display
  let categoriesToShow = []
  let pageTitle = ''

  if (!categoryId) {
    // Root level: show top-level categories (parentId === null)
    categoriesToShow = categories.filter(c => c.parentId === null)
    pageTitle = 'Каталог'
  } else {
    // Subcategory level: show child categories
    categoriesToShow = categories.filter(c => c.parentId === parseInt(categoryId))
    pageTitle = parentCategory ? `${parentCategory.name}` : 'Каталог'
  }

  const handleAllProductsClick = () => {
    if (categoryId) {
      // Go to products filtered by this category
      navigate(`/products?categoryId=${categoryId}`)
    } else {
      // Go to all products
      navigate('/products')
    }
  }

  const handleCategoryClick = (category) => {
    const childCategories = categories.filter(c => c.parentId === category.id)
    
    if (childCategories.length === 0) {
      // No subcategories: go directly to filtered products
      navigate(`/products?categoryId=${category.id}`)
    } else {
      // Has subcategories: go to category page
      navigate(`/catalog/${category.id}`)
    }
  }

  return (
    <div className="catalog">
      <div className="catalog__header">
        <h1 className="catalog__title">{pageTitle}</h1>
        {categoryId && (
          <button 
            className="catalog__back-button"
            onClick={() => navigate('/catalog')}
          >
            ← Вернуться к категориям
          </button>
        )}
      </div>

      <div className="catalog__content">
        {/* All Products Card */}
        <div 
          className="category-card"
          onClick={handleAllProductsClick}
        >
          <div className="category-card__image-wrapper">
            <div className="category-card__image category-card__image--all">
              Все товары
            </div>
          </div>
          <h3 className="category-card__title">
            {categoryId ? `Все ${parentCategory?.name}` : 'Все товары'}
          </h3>
          <p className="category-card__description">
            {categoryId 
              ? `Показать все товары категории "${parentCategory?.name}"`
              : 'Показать все доступные товары'}
          </p>
        </div>

        {/* Category Cards */}
        {categoriesToShow.map(category => (
          <div
            key={category.id}
            className="category-card"
            onClick={() => handleCategoryClick(category)}
          >
            <div className="category-card__image-wrapper">
              <img 
                src={category.icon} 
                alt={category.name}
                className="category-card__image"
              />
            </div>
            <h3 className="category-card__title">{category.name}</h3>
            <p className="category-card__description">{category.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Catalog
