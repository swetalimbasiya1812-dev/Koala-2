export default function ReviewsBar() {
return(
   <div className="flex items-center justify-center gap-1 py-3 text-sm bg-gray-50 border-b">
                {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-black" viewBox="0 0 24 24">
                        <path d="M12 2l2.9 6.1 6.7.9-4.8 4.7 1.1 6.7L12 17.8 6.1 20.4l1.1-6.7-4.8-4.7 6.7-.9L12 2z" />
                    </svg>
                ))}
                <span>50,000+ five star reviews globally</span>
            </div>
  );
}

           