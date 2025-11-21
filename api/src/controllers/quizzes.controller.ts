import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.ts";
import { NotFoundError } from "../lib/errors.ts";


export async function getAllQuizzes(req: Request, res: Response) {
  const { order, page } = req.query;
  const NB_QUIZZES_PER_PAGE = 10;

  // Add order by recent if needed
  let orderBy = {};
  
  if(order === 'recent'){
    orderBy = { published_at: 'desc' };
  }
  
  const quizzes = await prisma.quiz.findMany({
    include: {
      author: {
        select: {
          id: true,
          firstname: true,
          lastname: true,
          email: true,
          created_at: true,
          updated_at: true
        }
      },
      tags: {
        select: {
          tag: {
            select: {
              id: true,
              name: true,
              parent: true,
              children: true
            }
          }
        }
      }
    },
    orderBy
  });

  // If page is not provided return all quizzes
  if(!page) {
    res.json(quizzes);
    return;
  }

  // Making sure page is a positif number (otherwise --> error 422)
  const validePage = z.coerce.number().min(1).parse(page);
  // filter the quizzes by page
  const filteredQuizzes = quizzes.slice((NB_QUIZZES_PER_PAGE * validePage) - NB_QUIZZES_PER_PAGE, (NB_QUIZZES_PER_PAGE * validePage));

  if(!filteredQuizzes){
    throw new NotFoundError("Quizzes not found for this page");
  }

  res.json(filteredQuizzes);
}

export async function GetRecentQuizzes(req: Request, res: Response) {
  const quizzes = await prisma.quiz.findMany({
    include: {
      author: {
        select: {
          id: true,
          firstname: true,
          lastname: true,
          email: true,
          created_at: true,
          updated_at: true
        }
      },
      tags: {
        select: {
          tag: {
            select: {
              id: true,
              name: true,
              parent: true,
              children: true
            }
          }
        }
      }
    },
    orderBy: { published_at: 'desc' },
    take: 6
  });

  res.json(quizzes);
}

export async function getOneQuiz(req: Request, res: Response) {
  const quizId = z.coerce.number().min(1).parse(req.params.id);
  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: {
      author: {
        select: {
          id: true,
          firstname: true,
          lastname: true,
          email: true,
          created_at: true,
          updated_at: true
        }
      },
      tags: {
        select: {
          tag: {
            select: {
              id: true,
              name: true,
              parent: true,
              children: true
            }
          }
        }
      }
    }
  });

  if(!quiz) {
    throw new NotFoundError("Quiz not found");
  }

  res.json(quiz);
}
