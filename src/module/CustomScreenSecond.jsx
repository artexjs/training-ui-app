import React, { useState, useEffect, useMemo } from 'react';
import { Container, UncontrolledTooltip } from 'reactstrap';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { DataTableCard2, DateTime } from 'asab_webui_components';

export function CustomScreenSecond() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  // Стан для всіх даних
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Завантажуємо дані один раз
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://devtest.teskalabs.com/data');
        
        let data = response.data;
        if (data && data.data) data = data.data;
        
        if (!Array.isArray(data)) {
          data = typeof data === 'object' && data !== null ? Object.values(data) : [];
        }
        
        setAllUsers(data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setAllUsers([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Функція-лоадер, яка емулює серверну пагінацію
  const loader = async ({ params, setRows, setCount }) => {
    // params містить: { p: сторінка, i: ліміт, f: фільтр, sfield: сортування }
    
    let filteredData = [...allUsers];
    
    // 1. Фільтрація (якщо є)
    if (params.f) {
      const filterValue = params.f.toLowerCase();
      filteredData = filteredData.filter(user => 
        user.username?.toLowerCase().includes(filterValue)
      );
    }
    
    // 2. Сортування (якщо є)
    const sortKey = Object.keys(params).find(key => key.startsWith('s'));
    if (sortKey) {
      const field = sortKey.substring(1); // прибираємо 's' з початку
      const direction = params[sortKey]; // 'a' (asc) або 'd' (desc)
      
      filteredData.sort((a, b) => {
        let aVal = a[field] || '';
        let bVal = b[field] || '';
        
        if (typeof aVal === 'string') aVal = aVal.toLowerCase();
        if (typeof bVal === 'string') bVal = bVal.toLowerCase();
        
        if (aVal < bVal) return direction === 'a' ? -1 : 1;
        if (aVal > bVal) return direction === 'a' ? 1 : -1;
        return 0;
      });
    }
    
    // 3. Пагінація
    const page = params.p || 1;
    const limit = params.i || 10;
    const start = (page - 1) * limit;
    const paginatedData = filteredData.slice(start, start + limit);
    
    // 4. Відправляємо результати
    setRows(paginatedData);
    setCount(filteredData.length);
    
    return { rows: paginatedData, count: filteredData.length };
  };

  // Колонки (зверніть увагу: використовуємо `row`, а не `item`)
  const columns = [
    {
      title: t('Username'),
      sort: 'username', // Додаємо сортування
      render: ({ row }) => {
        const id = `row-${row.id}`;
        return (
          <div onClick={() => navigate(`/detail/${row.id}`)}>
            <span id={id} style={{ cursor: 'pointer', fontWeight: 'bold' }}>
              {row.username}
            </span>
            <UncontrolledTooltip placement="top" target={id}>
              {row.id}
            </UncontrolledTooltip>
          </div>
        );
      }
    },
    {
      title: t('Email'),
      sort: 'email', // Сортування за email
      render: ({ row }) => (
        <a href={`mailto:${row.email}`}>{row.email}</a>
      )
    },
    {
      title: t('Created'),
      sort: 'created', // Сортування за датою
      render: ({ row }) => <DateTime value={row.created} />
    },
    {
      title: t('Address'),
      sort: 'address', // Сортування за адресою
      render: ({ row }) => row.address || '—'
    }
  ];

  if (loading && allUsers.length === 0) {
    return (
      <Container className="mt-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <DataTableCard2
        columns={columns}
        loader={loader}
        initialLimit={10} // Початкова кількість рядків на сторінці
        header={
          <div className="d-flex justify-content-between align-items-center w-100">
            <h3 className="mb-0">{t('User List')}</h3>
            <span className="fw-bold text-muted">
              {t('Total')}: {allUsers.length}
            </span>
          </div>
        }
        rowHeight={45}
      />
    </Container>
  );
}