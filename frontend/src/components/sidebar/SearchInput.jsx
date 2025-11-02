// import { IoSearch } from "react-icons/io5";
// import React, { useState } from 'react'
// import { toast } from 'react-hot-toast';
// import useGetConversations from './../../hooks/useGetConversations';
// import useConversation from "../../zustand/useConversation";

// const SearchInput = () => {
//   const [search, setSearch] = useState("");
//   const { setSelectedConversation } = useConversation();
//   const { conversations } = useGetConversations(); 

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if(!search) return;
//     if(search.length < 3){
//       return toast.error("Must be at least 3 characters long");
//     }
//     //SEARCH ALGORITHM
//     const conversation = conversations.find((c) => c.fullName.toLowerCase().includes(search.toLowerCase()));

//     if(conversation){
//       setSelectedConversation(conversation);
//       setSearch("");
//     }
//     else toast.error("No such user found!");
//   };
//   return (
//     <form  onSubmit={handleSubmit} className='flex items-center gap-2'>
//         <input type='text' placeholder='Search...' className='input input-bordered rounded-full'
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         />
//         <button type='submit' className='btn btn-circle bg-sky-500 text-white'>
//         <IoSearch className="w-6 h-6 outline-none"/>

//         </button>
//     </form>
//   )
// }

// export default SearchInput

import { IoSearch } from "react-icons/io5";
import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import useGetConversations from './../../hooks/useGetConversations';
import useConversation from "../../zustand/useConversation";

// KMP Algorithm - Generate Partial Match Table (LPS Array)
const buildLPSArray = (pattern) => {
  const lps = new Array(pattern.length).fill(0);
  let j = 0; // length of the previous longest prefix suffix

  for (let i = 1; i < pattern.length; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (pattern[i] === pattern[j]) {
      j++;
    }
    lps[i] = j;
  }
  return lps;
};

// KMP Algorithm - Search Pattern in Text
const KMP = (text, pattern) => {
  const lps = buildLPSArray(pattern);
  let j = 0;

  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) {
      j = lps[j - 1];
    }

    if (text[i] === pattern[j]) {
      j++;
    }

    if (j === pattern.length) {
      return true; // Match found
    }
  }
  return false; // No match
};

const SearchInput = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const { setSelectedConversation } = useConversation();
  const { conversations } = useGetConversations();

  // Debounced search value
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500); // Debounce delay of 500ms
    return () => clearTimeout(timeout);
  }, [search]);

  // Search logic using KMP
  const searchAlgorithm = (query) => {
    if (query.length < 3) {
      toast.error("Search query must be at least 3 characters long");
      return [];
    }

    const matchedConversations = conversations.filter(conversation => {
      return KMP(conversation.fullName.toLowerCase(), query.toLowerCase());
    });

    return matchedConversations;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!debouncedSearch) return;

    const matchedConversations = searchAlgorithm(debouncedSearch);

    if (matchedConversations.length === 1) {
      setSelectedConversation(matchedConversations[0]);
      setSearch(""); // Clear the search input after selection
    } else if (matchedConversations.length > 1) {
      // Multiple results found, show results as selectable options
      setSearchResults(matchedConversations);
    } else {
      toast.error("No user found!");
    }
  };

  // Handle selecting a conversation from the search results
  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
    setSearch(""); // Clear the search input after selection
    setSearchResults([]); // Clear search results after selection
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Search..."
          className="input input-bordered rounded-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn btn-circle bg-sky-500 text-white">
          <IoSearch className="w-6 h-6 outline-none" />
        </button>
      </form>

      {/* Show search results if there are multiple matches */}
      {searchResults.length > 0 && (
        <div className="mt-2 max-h-60 overflow-y-auto bg-white shadow-lg rounded-md">
          {searchResults.map((conversation) => (
            <div
              key={conversation.id}
              className="p-2 cursor-pointer hover:bg-gray-200"
              onClick={() => handleSelectConversation(conversation)}
            >
              {conversation.fullName}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchInput;