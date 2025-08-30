import { NextRequest, NextResponse } from 'next/server';
import { searchTeas, getTeas } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const category = searchParams.get('category');
    const sortBy = searchParams.get('sort');

    let teas = query ? await searchTeas(query) : await getTeas();

    // Filter by category if specified
    if (category && category !== 'all') {
      teas = teas.filter(tea => 
        tea.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    // Sort teas
    if (sortBy) {
      switch (sortBy) {
        case 'name':
          teas.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'price-low':
          teas.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          teas.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          teas.sort((a, b) => b.rating - a.rating);
          break;
        default:
          break;
      }
    }

    return NextResponse.json({ teas });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
