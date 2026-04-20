import React, { useState, useEffect, useMemo } from 'react';
import { Container, UncontrolledTooltip } from 'reactstrap';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { DataTableCard2, DateTime, AdvancedCard } from 'asab_webui_components';

export function TableScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {

    fetchData();
  }, []);

  const loader = async ({ params, setRows, setCount }) => {
    
    
    let filteredData = [...allUsers];
    
  
    if (params.f) {
      const filterValue = params.f.toLowerCase();
      filteredData = filteredData.filter(user => 
        user.username?.toLowerCase().includes(filterValue)
      );
    }
    

    const sortKey = Object.keys(params).find(key => key.startsWith('s'));
    if (sortKey) {
      const field = sortKey.substring(1); 
      const direction = params[sortKey]; 
      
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
    
  
    const page = params.p || 1;
    const limit = params.i || 10;
    const start = (page - 1) * limit;
    const paginatedData = filteredData.slice(start, start + limit);
    console.log(paginatedData)

    setRows(paginatedData);
    setCount(filteredData.length);
    
    return { rows: paginatedData, count: filteredData.length };
  };

  const columns = [
    {
      title: t('Training|User name'),
      sort: 'username', 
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
      title: t('Training|Email'),
      sort: 'email', 
      render: ({ row }) => (
        <a href={`mailto:${row.email}`}>{row.email}</a>
      )
    },
    {
      title: t('Training|Created At'),
      sort: 'created', 
      render: ({ row }) => <DateTime value={row.created} />
    },
    {
      title: t('Training|Address'),
      sort: 'address', 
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
        initialLimit={10} 
        disableParams={['i']} 
        header={
          <div className="d-flex justify-content-between align-items-center m-2">
            <h3 className="">{t('Training|User List')}</h3>
            <span className="fw-bold text-muted">
              {t('Training|Total')}: {allUsers.length}
            </span>
          </div>
        }
        rowHeight={45}
      />

       
    </Container>
  );



}

