'use client'

import { useState, useEffect } from 'react'

export default function AccountingApp() {
  const [transactions, setTransactions] = useState([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('income')
  const [balance, setBalance] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem('transactions')
    if (saved) {
      const parsed = JSON.parse(saved)
      setTransactions(parsed)
      calculateBalance(parsed)
    }
  }, [])

  const calculateBalance = (txs) => {
    const total = txs.reduce((acc, tx) => {
      return tx.type === 'income' ? acc + tx.amount : acc - tx.amount
    }, 0)
    setBalance(total)
  }

  const addTransaction = (e) => {
    e.preventDefault()

    if (!description || !amount || isNaN(amount)) return

    const newTransaction = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      type,
      date: new Date().toLocaleDateString('ar-EG')
    }

    const updated = [newTransaction, ...transactions]
    setTransactions(updated)
    localStorage.setItem('transactions', JSON.stringify(updated))
    calculateBalance(updated)

    setDescription('')
    setAmount('')
  }

  const deleteTransaction = (id) => {
    const updated = transactions.filter(tx => tx.id !== id)
    setTransactions(updated)
    localStorage.setItem('transactions', JSON.stringify(updated))
    calculateBalance(updated)
  }

  const incomeTotal = transactions
    .filter(tx => tx.type === 'income')
    .reduce((acc, tx) => acc + tx.amount, 0)

  const expenseTotal = transactions
    .filter(tx => tx.type === 'expense')
    .reduce((acc, tx) => acc + tx.amount, 0)

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>💰 نظام المحاسبة</h1>
      </div>

      <div style={styles.balanceCard}>
        <h2 style={styles.balanceLabel}>الرصيد الحالي</h2>
        <div style={{
          ...styles.balanceAmount,
          color: balance >= 0 ? '#10b981' : '#ef4444'
        }}>
          {balance.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م
        </div>
      </div>

      <div style={styles.summaryContainer}>
        <div style={{...styles.summaryCard, ...styles.incomeCard}}>
          <div style={styles.summaryLabel}>الإيرادات</div>
          <div style={styles.summaryAmount}>
            +{incomeTotal.toLocaleString('ar-EG', { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div style={{...styles.summaryCard, ...styles.expenseCard}}>
          <div style={styles.summaryLabel}>المصروفات</div>
          <div style={styles.summaryAmount}>
            -{expenseTotal.toLocaleString('ar-EG', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      <div style={styles.formCard}>
        <h3 style={styles.formTitle}>إضافة عملية جديدة</h3>
        <form onSubmit={addTransaction} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>البيان</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="مثال: راتب - إيجار - مبيعات"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>المبلغ (ج.م)</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>النوع</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              style={styles.select}
            >
              <option value="income">إيراد ➕</option>
              <option value="expense">مصروف ➖</option>
            </select>
          </div>

          <button type="submit" style={styles.submitButton}>
            إضافة العملية
          </button>
        </form>
      </div>

      <div style={styles.transactionsCard}>
        <h3 style={styles.transactionsTitle}>السجل المالي</h3>
        {transactions.length === 0 ? (
          <p style={styles.emptyState}>لا توجد عمليات مالية حتى الآن</p>
        ) : (
          <div style={styles.transactionsList}>
            {transactions.map((tx) => (
              <div
                key={tx.id}
                style={{
                  ...styles.transactionItem,
                  borderRight: `4px solid ${tx.type === 'income' ? '#10b981' : '#ef4444'}`
                }}
              >
                <div style={styles.transactionInfo}>
                  <div style={styles.transactionDescription}>{tx.description}</div>
                  <div style={styles.transactionDate}>{tx.date}</div>
                </div>
                <div style={styles.transactionRight}>
                  <div style={{
                    ...styles.transactionAmount,
                    color: tx.type === 'income' ? '#10b981' : '#ef4444'
                  }}>
                    {tx.type === 'income' ? '+' : '-'}
                    {tx.amount.toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م
                  </div>
                  <button
                    onClick={() => deleteTransaction(tx.id)}
                    style={styles.deleteButton}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '2.5rem',
    color: '#1f2937',
    margin: 0,
  },
  balanceCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    marginBottom: '20px',
  },
  balanceLabel: {
    fontSize: '1.2rem',
    color: '#6b7280',
    margin: '0 0 10px 0',
  },
  balanceAmount: {
    fontSize: '3rem',
    fontWeight: 'bold',
    margin: 0,
  },
  summaryContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '20px',
  },
  summaryCard: {
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  incomeCard: {
    backgroundColor: '#d1fae5',
  },
  expenseCard: {
    backgroundColor: '#fee2e2',
  },
  summaryLabel: {
    fontSize: '1rem',
    color: '#374151',
    marginBottom: '8px',
  },
  summaryAmount: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937',
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    marginBottom: '20px',
  },
  formTitle: {
    fontSize: '1.5rem',
    color: '#1f2937',
    marginTop: 0,
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '0.95rem',
    color: '#374151',
    marginBottom: '5px',
    fontWeight: 'bold',
  },
  input: {
    padding: '12px',
    fontSize: '1rem',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  select: {
    padding: '12px',
    fontSize: '1rem',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    outline: 'none',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  submitButton: {
    padding: '14px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: '#3b82f6',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    marginTop: '10px',
  },
  transactionsCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  transactionsTitle: {
    fontSize: '1.5rem',
    color: '#1f2937',
    marginTop: 0,
    marginBottom: '20px',
  },
  emptyState: {
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: '1.1rem',
    padding: '40px',
  },
  transactionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  transactionItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
  },
  transactionInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  transactionDescription: {
    fontSize: '1.1rem',
    color: '#1f2937',
    fontWeight: 'bold',
  },
  transactionDate: {
    fontSize: '0.85rem',
    color: '#6b7280',
  },
  transactionRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  transactionAmount: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: '8px 12px',
    fontSize: '1.2rem',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '6px',
    transition: 'background-color 0.2s',
  },
}
