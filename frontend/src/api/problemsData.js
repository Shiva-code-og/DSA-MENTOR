// src/api/problemsData.js
// Dynamic Problem Fetching Layer

import api from './axios';

import {
  fetchChapterModules,
  getAllDynamicCuratedProblems,
  fetchRandomLeetCodeProblem,
  getLeetCodeProblemByIdOrSlug,
  CHAPTER_CONFIGS
} from './modulesData';

let memoryCache = null;

export {
  fetchChapterModules,
  getAllDynamicCuratedProblems,
  fetchRandomLeetCodeProblem,
  getLeetCodeProblemByIdOrSlug,
  CHAPTER_CONFIGS
};

export async function fetchAllLeetCodeProblems() {
  if (memoryCache && memoryCache.length > 0) {
    return memoryCache;
  }

  const list = await getAllDynamicCuratedProblems();
  memoryCache = list;
  return list;
}

export async function getProblemById(idOrSlug) {
  const target = String(idOrSlug).toLowerCase().trim();
  if (/^[a-f0-9]{24}$/.test(target)) {
    const { data } = await api.get(`/problems/${target}`);
    return {
      ...data,
      platformId: data._id,
      testCases: (data.sampleTestCases || []).map(testCase => ({
        ...testCase,
        expected: testCase.expectedOutput,
      })),
    };
  }

  const list = await getAllDynamicCuratedProblems();

  const found = list.find(
    p => String(p.id).toLowerCase() === target ||
         String(p.frontendQuestionId).toLowerCase() === target ||
         (p.titleSlug && p.titleSlug.toLowerCase() === target) ||
         p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === target
  );

  if (found) return found;

  const fromFullApi = await getLeetCodeProblemByIdOrSlug(idOrSlug);
  return fromFullApi;
}
