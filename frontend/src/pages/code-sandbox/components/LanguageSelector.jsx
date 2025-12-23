import React from 'react';
import Select from '../../../components/ui/Select';

const LanguageSelector = ({ language, setLanguage }) => {
  const languageOptions = [
    { value: 'javascript', label: 'JavaScript', description: 'Node.js runtime' },
    { value: 'python', label: 'Python', description: 'Python 3.11' },
    { value: 'java', label: 'Java', description: 'OpenJDK 17' },
    { value: 'cpp', label: 'C++', description: 'GCC 11.2' },
    { value: 'c', label: 'C', description: 'GCC 11.2' },
    { value: 'csharp', label: 'C#', description: '.NET 7.0' },
    { value: 'go', label: 'Go', description: 'Go 1.20' },
    { value: 'rust', label: 'Rust', description: 'Rust 1.70' },
    { value: 'ruby', label: 'Ruby', description: 'Ruby 3.2' },
    { value: 'php', label: 'PHP', description: 'PHP 8.2' },
    { value: 'swift', label: 'Swift', description: 'Swift 5.8' },
    { value: 'kotlin', label: 'Kotlin', description: 'Kotlin 1.8' },
    { value: 'typescript', label: 'TypeScript', description: 'TS 5.0' },
    { value: 'scala', label: 'Scala', description: 'Scala 3.2' },
    { value: 'r', label: 'R', description: 'R 4.3' },
    { value: 'perl', label: 'Perl', description: 'Perl 5.36' },
    { value: 'lua', label: 'Lua', description: 'Lua 5.4' },
    { value: 'haskell', label: 'Haskell', description: 'GHC 9.2' },
    { value: 'elixir', label: 'Elixir', description: 'Elixir 1.14' },
    { value: 'dart', label: 'Dart', description: 'Dart 3.0' },
    { value: 'julia', label: 'Julia', description: 'Julia 1.9' },
    { value: 'clojure', label: 'Clojure', description: 'Clojure 1.11' },
    { value: 'assembly', label: 'Assembly', description: 'NASM 2.15' }
  ];

  return (
    <Select
      label="Programming Language"
      description="Select your preferred language for code execution"
      options={languageOptions}
      value={language}
      onChange={setLanguage}
      searchable
      className="mb-4"
    />
  );
};

export default LanguageSelector;