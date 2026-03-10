import React from 'react';
import { dummyTestimonial, assets } from '../../assets/assets';

const TestimonialsSection = () => {
  return (
    <div className="pb-10 px-4 md:px-8">
      <h2 className="text-2xl font-medium text-gray-800">Testimonials</h2>
      <p className="text-sm text-gray-500 mt-2">
        Hear from our learners as they share their journeys of transformation,
        success, and how our platform has made a difference in their lives.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {dummyTestimonial.map((testimonial, index) => (
          <div
            key={index}
            className="text-xs text-left border border-gray-300/40 p-4 rounded-lg bg-white shadow-sm overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              <img
                className="h-10 w-10 rounded-full"
                src={testimonial.image} // make sure dummyTestimonial has image
                alt={testimonial.name}
              />
              <div>
                <h1 className="text-sm font-medium text-gray-800">{testimonial.name}</h1>
                <p className="text-gray-600">{testimonial.role}</p>
              </div>
            </div>

            {/* Body */}
            <div>
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    className="h-3 w-3"
                    src={i < Math.floor(testimonial.rating) ? assets.star : assets.star_blank}
                    alt="star"
                  />
                ))}
              </div>
              <p className="text-gray-500 text-xs mt-5">{testimonial.feedback}</p>
              <a href="#" className="text-blue-600 underline ">
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;
