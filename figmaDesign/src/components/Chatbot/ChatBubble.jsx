// import React from 'react';

// export default function ChatBubble({ 
//   who = 'bot', 
//   text, 
//   timestamp, 
//   status, // 'sending', 'sent', 'delivered', 'read'
//   isTyping = false 
// }) {
//   const isUser = who === 'user';
  
//   return (
//     <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
//       <div className={`flex flex-col max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
        
//         {/* Message Bubble */}
//         <div className={`
//           relative rounded-2xl px-4 py-3 shadow-sm transition-all duration-200
//           ${isUser 
//             ? 'bg-blue-600 text-white rounded-br-md hover:bg-blue-700' 
//             : 'bg-gray-50 text-gray-800 border border-gray-200 rounded-bl-md hover:bg-white'
//           }
//           ${status === 'sending' && 'opacity-70'}
//         `}>
          
//           {/* Message Content */}
//           {isTyping ? (
//             <div className="flex space-x-1">
//               <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
//               <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
//               <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
//             </div>
//           ) : (
//             <p className="text-sm leading-relaxed whitespace-pre-wrap">{text}</p>
//           )}
          
//           {/* Tail */}
//           <div className={`
//             absolute top-0 w-3 h-3
//             ${isUser 
//               ? 'right-0 transform translate-x-1 -translate-y-1 rotate-45 bg-blue-600' 
//               : 'left-0 transform -translate-x-1 -translate-y-1 rotate-45 bg-gray-50 border-l border-t border-gray-200'
//             }
//           `}></div>
//         </div>
        
//         {/* Timestamp and Status */}
//         <div className={`flex items-center gap-2 mt-1 px-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
//           {timestamp && (
//             <span className="text-xs text-gray-500">
//               {timestamp}
//             </span>
//           )}
          
//           {/* Message Status Indicators */}
//           {isUser && status && (
//             <div className="flex items-center">
//               {status === 'sending' && (
//                 <span className="text-xs text-gray-400">Sending...</span>
//               )}
//               {status === 'sent' && (
//                 <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
//                 </svg>
//               )}
//               {status === 'delivered' && (
//                 <div className="flex">
//                   <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
//                   </svg>
//                   <svg className="w-3 h-3 -ml-1 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
//                   </svg>
//                 </div>
//               )}
//               {status === 'read' && (
//                 <div className="flex text-blue-500">
//                   <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
//                   </svg>
//                   <svg className="w-3 h-3 -ml-1" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
//                   </svg>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }