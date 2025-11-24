export const metadata = {
  title: 'نظام المحاسبة',
  description: 'تطبيق محاسبة متكامل',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif' }}>{children}</body>
    </html>
  )
}
