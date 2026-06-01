// ==========================================================
// useProducts Hook
// 职责：封装商品数据获取逻辑（商品列表、单个商品、分类筛选）
// 从 mockData 或 API 获取数据
// ==========================================================
import { useState, useEffect } from 'react'
import { getProducts, getProductById } from '../utils/mockData.js'

export function useProducts(categoryId) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: 根据 categoryId 筛选
    const data = getProducts()
    setProducts(data)
    setLoading(false)
  }, [categoryId])

  return { products, loading }
}

export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      const data = getProductById(id)
      setProduct(data)
      setLoading(false)
    }
  }, [id])

  return { product, loading }
}
