
export const metadata = {
  title: 'Redbox AI',
    description: 'Redbox AI',
    };

    export default function RootLayout({
      children,
      }: {
        children: React.ReactNode;
        }) {
          return (
              <html lang="pt-BR">
                    <body>{children}</body>
                        </html>
                          );
                          }